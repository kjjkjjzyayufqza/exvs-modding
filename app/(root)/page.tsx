// Static export has no middleware, so `/` picks a language in the browser.
const pickLanguage = `
var supported = ['en', 'zh', 'ja'];
var pick = 'en';
var wanted = navigator.languages || [navigator.language || ''];
for (var i = 0; i < wanted.length; i++) {
  var code = String(wanted[i]).toLowerCase().split('-')[0];
  if (supported.indexOf(code) > -1) { pick = code; break; }
}
location.replace('/' + pick);
`;

export default function RootRedirect() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: pickLanguage }} />
      <noscript>
        <meta httpEquiv="refresh" content="0; url=/en" />
      </noscript>
      <a href="/en">EXVS Modding</a>
    </>
  );
}
