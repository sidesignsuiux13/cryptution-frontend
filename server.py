from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
import os
os.chdir(Path(__file__).resolve().parent / 'public')
class Site(SimpleHTTPRequestHandler):
 def do_GET(self):
  if '.' not in self.path.split('?')[0]:self.path='/index.html'
  super().do_GET()
ThreadingHTTPServer(('127.0.0.1',4173),Site).serve_forever()
