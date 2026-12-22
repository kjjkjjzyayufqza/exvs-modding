// Writes and reads author metadata in WebP and PNG files. Pixels stay byte for byte the same.
import { crc32 } from 'node:zlib';

const xml = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

/** @param {{ name: string, url: string, line: string, source: string, ref: string }} credit */
function xmp({ name, url, line, source, ref }) {
  return Buffer.from(
    `<?xpacket begin="\ufeff" id="W5M0MpCehiHzreSzNTczkc9d"?><x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"><rdf:Description rdf:about="" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/" xmlns:xmpRights="http://ns.adobe.com/xap/1.0/rights/" photoshop:Credit="${xml(name)}" photoshop:Source="${xml(source)}" xmpRights:Marked="True" xmpRights:WebStatement="${xml(source)}/en/docs/copyright" dc:identifier="${ref}"><dc:creator><rdf:Seq><rdf:li>${xml(name)}</rdf:li><rdf:li>${xml(url)}</rdf:li></rdf:Seq></dc:creator><dc:rights><rdf:Alt><rdf:li xml:lang="x-default">${xml(line)}</rdf:li></rdf:Alt></dc:rights></rdf:Description></rdf:RDF></x:xmpmeta><?xpacket end="r"?>`,
    'utf8',
  );
}

/** A little-endian TIFF block with ImageDescription, Artist, and Copyright. */
function exif({ name, line, source }) {
  const ascii = (text) => Buffer.from(`${text.replace('©', '(c)').replace(/ · /g, ', ')}\0`, 'latin1');
  const tags = [
    [0x010e, ascii(source)],
    [0x013b, ascii(name)],
    [0x8298, ascii(line)],
  ];
  const head = Buffer.alloc(8 + 2 + tags.length * 12 + 4);
  head.write('II*\0', 0, 'latin1');
  head.writeUInt32LE(8, 4);
  head.writeUInt16LE(tags.length, 8);
  let offset = head.length;
  tags.forEach(([tag, value], i) => {
    const at = 10 + i * 12;
    head.writeUInt16LE(tag, at);
    head.writeUInt16LE(2, at + 2);
    head.writeUInt32LE(value.length, at + 4);
    if (value.length > 4) {
      head.writeUInt32LE(offset, at + 8);
      offset += value.length;
    } else value.copy(head, at + 8);
  });
  return Buffer.concat([head, ...tags.map(([, v]) => v).filter((v) => v.length > 4)]);
}

function riffChunks(file) {
  const chunks = [];
  for (let at = 12; at + 8 <= file.length; ) {
    const size = file.readUInt32LE(at + 4);
    chunks.push([file.toString('latin1', at, at + 4), file.subarray(at + 8, at + 8 + size)]);
    at += 8 + size + (size & 1);
  }
  return chunks;
}

function webp(file, credit) {
  const chunks = riffChunks(file).filter(([id]) => id !== 'EXIF' && id !== 'XMP ');
  const [id, data] = chunks[0];
  if (id !== 'VP8X') {
    const lossless = id === 'VP8L';
    const bits = lossless ? data.readUInt32LE(1) : 0;
    const width = lossless ? (bits & 0x3fff) + 1 : data.readUInt16LE(6) & 0x3fff;
    const height = lossless ? ((bits >>> 14) & 0x3fff) + 1 : data.readUInt16LE(8) & 0x3fff;
    const head = Buffer.alloc(10);
    head[0] = lossless && (bits >>> 28) & 1 ? 0x10 : 0;
    head.writeUIntLE(width - 1, 4, 3);
    head.writeUIntLE(height - 1, 7, 3);
    chunks.unshift(['VP8X', head]);
  }
  const head = Buffer.from(chunks[0][1]);
  head[0] |= 0x08 | 0x04;
  chunks[0] = ['VP8X', head];
  chunks.push(['EXIF', exif(credit)], ['XMP ', xmp(credit)]);

  const body = chunks.map(([name, value]) => {
    const size = Buffer.alloc(4);
    size.writeUInt32LE(value.length);
    return Buffer.concat([Buffer.from(name, 'latin1'), size, value, Buffer.alloc(value.length & 1)]);
  });
  const riff = Buffer.concat([Buffer.from('RIFF\0\0\0\0WEBP', 'latin1'), ...body]);
  riff.writeUInt32LE(riff.length - 8, 4);
  return riff;
}

function png(file, credit) {
  const chunk = (type, data) => {
    const out = Buffer.alloc(12 + data.length);
    out.writeUInt32BE(data.length);
    out.write(type, 4, 'latin1');
    data.copy(out, 8);
    out.writeUInt32BE(crc32(out.subarray(4, 8 + data.length)), 8 + data.length);
    return out;
  };
  const text = (key, value) => chunk('iTXt', Buffer.from(`${key}\0\0\0\0\0${value}`, 'utf8'));
  // Signature (8 bytes) and IHDR (25 bytes) stay first.
  return Buffer.concat([
    file.subarray(0, 33),
    text('Author', credit.name),
    text('Copyright', credit.line),
    text('XML:com.adobe.xmp', xmp(credit).toString('utf8')),
    file.subarray(33),
  ]);
}

export const hasCredit = (file) => file.includes('photoshop:Credit=');

/** @returns {Buffer} the image with its credit, or the same buffer when it has one */
export function creditImage(file, credit) {
  if (hasCredit(file)) return file;
  if (file.toString('latin1', 0, 4) === 'RIFF') return webp(file, credit);
  if (file.toString('latin1', 1, 4) === 'PNG') return png(file, credit);
  throw new Error('Unsupported image format');
}
