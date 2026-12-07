"""Verificación básica de API Node.js / MySQL. Ejecutar: python tools/verificar_api.py"""
import json
from urllib.request import urlopen,Request
from urllib.error import HTTPError,URLError
BASE='http://localhost:4000/api/'
def get(route):
    with urlopen(BASE+route, timeout=8) as response:
        assert response.status==200
        return json.load(response)
def main():
    health=get('health')
    assert health['ok'] and health['data']['status']=='ok'
    print('[OK] Backend Node.js y base MySQL conectados')
    data=get('bootstrap')['data']
    for key in ('categories','products','promotions','gallery','locations','settings'):
        assert key in data,key
        print('[OK]',key,len(data[key]))
    assert data['products'] and data['locations']
    me=get('auth/me')
    assert me['ok'] and me['data'] is None
    print('[OK] Sin sesión pública')
    try:
        urlopen(Request(BASE+'admin/data'),timeout=8)
    except HTTPError as error:
        assert error.code==401,f'Esperado 401, recibido {error.code}'
        print('[OK] Área administrativa protegida')
    else:
        raise AssertionError('Área administrativa desprotegida')
    try:
        status=get('chat/status')['data']
        print('[INFO] Ollama disponible:',status.get('available'),'modelo instalado:',status.get('installed'))
    except URLError:
        print('[INFO] No se pudo consultar estado Ollama')
    print('Verificación básica completa. Falta probar CRUD y la inferencia de Ollama en el navegador.')
if __name__=='__main__':
    try:main()
    except (URLError,ConnectionError) as error:
        print('No se pudo conectar a Node.js. Inicia la API y MySQL:',error)
        raise SystemExit(1)
