"""Loopback-only fallback for a fully extracted offline copy."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import errno, sys, webbrowser
ROOT = Path(__file__).resolve().parent / 'web'
class Local(SimpleHTTPRequestHandler):
    extensions_map = dict(SimpleHTTPRequestHandler.extensions_map, **{'.js':'text/javascript','.otf':'font/otf','.pcm':'application/octet-stream'})
    def __init__(self,*args,**kwargs):
        super().__init__(*args,directory=str(ROOT),**kwargs)
    def send_head(self):
        target = Path(self.translate_path(self.path)).resolve()
        if self.headers.get('Host') != '127.0.0.1:'+str(self.server.server_port) or ROOT not in (target,*target.parents):
            self.send_error(403)
            return
        return super().send_head()
    def list_directory(self):
        self.send_error(404)
    def end_headers(self):
        self.send_header('Cache-Control','no-cache')
        super().end_headers()
try:
    http = ThreadingHTTPServer(('127.0.0.1',41738),Local)
except OSError as exc:
    if exc.errno not in (errno.EADDRINUSE, errno.EACCES): raise
    http = ThreadingHTTPServer(('127.0.0.1',0),Local)
url='http://127.0.0.1:'+str(http.server_port)+'/'
print('Choir preview   '+url+'   (Ctrl+C to stop)',flush=True)
if '--open' in sys.argv: webbrowser.open(url)
with http:
    try: http.serve_forever()
    except KeyboardInterrupt: pass
