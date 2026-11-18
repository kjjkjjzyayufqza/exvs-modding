# Linux test runs only: the extractor names folders like "models\x". Turn them into real subfolders and keep a link.
import os, shutil, sys
for root in sys.argv[1:]:
    for dirpath, dirnames, filenames in os.walk(root, topdown=False):
        for name in dirnames + filenames:
            if '\\' not in name:
                continue
            src = os.path.join(dirpath, name)
            if os.path.islink(src):
                continue
            dst = os.path.join(dirpath, *name.split('\\'))
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            if os.path.isdir(src):
                os.makedirs(dst, exist_ok=True)
                for n in os.listdir(src):
                    shutil.move(os.path.join(src, n), os.path.join(dst, n))
                os.rmdir(src)
            else:
                shutil.move(src, dst)
            os.symlink(os.path.relpath(dst, dirpath), src)
            print(src, '->', dst)
