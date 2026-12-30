"""Local bridge to Open-LLM-VTuber model metadata and speech interface."""
from pathlib import Path
from upstream.live2d_model import Live2dModel
from upstream.tts_interface import TTSInterface
import subprocess, json, hashlib
from urllib.parse import quote
root=Path(__file__).resolve().parent
models=root/'models'
emotions=Live2dModel('host',str(root/'model_dict.json'))
class Voice(TTSInterface):
    def __init__(self,lang,host):
        self.voice=('ms' if lang=='ms' else 'en')+{'Airi':'+f3','Ren':'+m3','Hana':'+f4'}.get(host,'')
    def generate_audio(self,text,file_name_no_ext=None):
        return subprocess.run(['espeak-ng','--stdout','-v',self.voice,'-s','154','--stdin'],input=text[:850].encode(),capture_output=True,check=True,timeout=15).stdout

def available():
    result=[]
    for path in sorted(models.rglob('*.model3.json')):
        try:
            path.resolve().relative_to(models)
            if path.parent==models:continue
            refs=json.loads(path.read_text(encoding='utf-8-sig'))['FileReferences']
            files=[refs['Moc'],*refs['Textures']]
            if len(files)<2 or not all((path.parent/f).resolve().is_relative_to(models) and (path.parent/f).is_file() for f in files):continue
            rel=path.relative_to(root).as_posix()
            result.append(dict(id=hashlib.sha256(rel.encode()).hexdigest()[:16],url='/'+quote(rel),name=path.name[:-12],expressions=[x['Name'] for x in refs.get('Expressions',[])]))
        except (KeyError,ValueError,TypeError,OSError):continue
    return result
