"""Etapa 22: a API aceita chamadas das páginas da loja (porta 5500)."""
from fastapi.testclient import TestClient

from api import app

cliente = TestClient(app)


def test_vitrine_pode_chamar_a_api():
    resposta = cliente.get("/", headers={"Origin": "http://127.0.0.1:5500"})
    assert resposta.headers["access-control-allow-origin"] == "http://127.0.0.1:5500"


def test_site_estranho_nao_ganha_permissao():
    resposta = cliente.get("/", headers={"Origin": "http://site-estranho.com"})
    assert "access-control-allow-origin" not in resposta.headers
