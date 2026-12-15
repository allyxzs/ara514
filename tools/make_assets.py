#!/usr/bin/env python3
"""Gera assets/print.png e assets/demo.gif do ARA 514 com PIL.

Desenha o mural de cortiça com crachás pendurados (cordão + presilha),
papel de onboarding e bilhetinhos do clima — mesma metáfora da página web.
"""
import math
import os
import random

from PIL import Image, ImageDraw, ImageFont

RAIZ = os.path.join(os.path.dirname(__file__), "..")
ASSETS = os.path.join(RAIZ, "assets")

CORTICA = (200, 155, 98)
MADEIRA = (110, 74, 42)
PAPEL = (253, 253, 248)
TINTA = (58, 42, 26)
CORES = {
    "triagem": (181, 101, 29),
    "entrevista": (46, 125, 107),
    "teste": (168, 132, 26),
    "proposta": (122, 74, 43),
    "contratado": (63, 109, 78),
}
CRACHAS = [
    ("triagem", "Marina Lopes", "Dev Backend"),
    ("entrevista", "Rafael Duarte", "Dev Backend"),
    ("teste", "Beatriz Melo", "Dev Backend"),
    ("proposta", "Tiago Ramos", "Dev Backend"),
    ("contratado", "Julia Prado", "Dev Backend"),
]


def fonte(tamanho, negrito=False):
    nomes = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf" if negrito
        else "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if negrito
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    for nome in nomes:
        if os.path.exists(nome):
            return ImageFont.truetype(nome, tamanho)
    return ImageFont.load_default()


def mural(largura, altura):
    img = Image.new("RGB", (largura, altura), MADEIRA)
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([14, 14, largura - 14, altura - 14], 8, fill=CORTICA)
    rng = random.Random(514)
    for _ in range(2600):
        x = rng.randint(20, largura - 20)
        y = rng.randint(20, altura - 20)
        tom = rng.choice([(176, 130, 76), (217, 178, 124), (188, 142, 84)])
        d.ellipse([x, y, x + 3, y + 3], fill=tom)
    return img


def cracha(d, cx, topo, etapa, nome, vaga, balanco=0.0):
    """Crachá pendurado: cordão em V, presilha metálica e cartão."""
    cor = CORES[etapa]
    desloc = int(math.sin(balanco) * 10)
    x0, y0 = cx - 78 + desloc, topo + 46
    x1, y1 = cx + 78 + desloc, topo + 252
    # cordão
    d.line([cx - 34, topo, cx + desloc, y0 - 4], fill=cor, width=7)
    d.line([cx + 34, topo, cx + desloc, y0 - 4], fill=cor, width=7)
    # cartão com sombra
    d.rounded_rectangle([x0 + 4, y0 + 5, x1 + 4, y1 + 5], 12, fill=(140, 104, 62))
    d.rounded_rectangle([x0, y0, x1, y1], 12, fill=PAPEL, outline=(201, 184, 150), width=2)
    # presilha
    d.rounded_rectangle([cx - 13 + desloc, y0 - 12, cx + 13 + desloc, y0 + 6], 3,
                        fill=(180, 180, 180), outline=(102, 102, 102), width=2)
    # foto com iniciais
    iniciais = "".join(p[0] for p in nome.split()[:2])
    d.ellipse([cx - 34 + desloc, y0 + 24, cx + 34 + desloc, y0 + 92], fill=cor,
              outline=(232, 220, 192), width=4)
    d.text((cx + desloc, y0 + 58), iniciais, font=fonte(30, True), fill=(255, 248, 230), anchor="mm")
    d.text((cx + desloc, y0 + 122), nome, font=fonte(19, True), fill=TINTA, anchor="mm")
    d.text((cx + desloc, y0 + 148), vaga, font=fonte(15), fill=(107, 84, 58), anchor="mm")
    d.rounded_rectangle([x0 + 12, y1 - 44, x1 - 12, y1 - 12], 4, fill=cor)
    d.text((cx + desloc, y1 - 28), etapa.upper(), font=fonte(15, True),
           fill=(255, 248, 230), anchor="mm")


def cena(largura=1280, altura=800, balanco=0.0, feitos=5):
    img = mural(largura, altura)
    d = ImageDraw.Draw(img)
    # placa do título
    d.rounded_rectangle([44, 40, 700, 128], 6, fill=(247, 236, 210), outline=(138, 106, 63), width=3)
    d.text((66, 56), "ARA 514 · Recursos Humanos", font=fonte(34, True), fill=TINTA)
    d.text((66, 98), "mural da equipe — crachás por etapa do funil", font=fonte(18), fill=(107, 84, 58))
    d.rounded_rectangle([880, 52, 1236, 116], 6, fill=(255, 248, 230), outline=(138, 106, 63), width=2)
    d.text((900, 64), "3 vagas abertas · 9 ativos", font=fonte(20, True), fill=TINTA)
    d.text((900, 90), "conversão 23,1% · ref. 2026-12-15", font=fonte(16), fill=(107, 84, 58))
    # fileira de crachás
    for i, (etapa, nome, vaga) in enumerate(CRACHAS):
        cracha(d, 150 + i * 245, 168, etapa, nome, vaga, balanco + i * 0.7)
    # papel de onboarding
    d.rounded_rectangle([48, 512, 640, 756], 4, fill=(255, 253, 242))
    d.ellipse([330, 500, 356, 526], fill=(192, 57, 43))
    d.text((72, 528), f"Onboarding: {feitos}/8 tarefas ({feitos * 12.5:.1f}%)".replace(".", ","),
           font=fonte(21, True), fill=TINTA)
    tarefas = ["Contrato e documentos", "Notebook e crachá", "Conhecer o time",
               "Segurança da informação", "Acesso aos sistemas"]
    for i, tarefa in enumerate(tarefas):
        y = 566 + i * 36
        d.rectangle([74, y, 94, y + 20], outline=TINTA, width=2)
        if i < feitos - 2:
            d.line([76, y + 11, 83, y + 18], fill=(63, 109, 78), width=4)
            d.line([83, y + 18, 93, y + 2], fill=(63, 109, 78), width=4)
        d.text((106, y - 2), tarefa, font=fonte(18), fill=TINTA)
    # bilhetinhos do clima
    bilhetes = [("Liderança", "4,3/5", (255, 243, 176)), ("Carga de trabalho", "2,9/5 !", (255, 217, 192)),
                ("Reconhecimento", "4,0/5", (216, 236, 200)), ("Ambiente e colegas", "4,7/5", (249, 213, 229))]
    for i, (dim, nota, cor) in enumerate(bilhetes):
        x = 688 + (i % 2) * 272
        y = 512 + (i // 2) * 128
        d.rectangle([x + 4, y + 5, x + 252, y + 117], fill=(140, 104, 62))
        d.rectangle([x, y, x + 248, y + 112], fill=cor)
        d.text((x + 16, y + 14), dim, font=fonte(17), fill=TINTA)
        d.text((x + 16, y + 44), nota, font=fonte(32, True), fill=TINTA)
    return img


def main():
    os.makedirs(ASSETS, exist_ok=True)
    cena().save(os.path.join(ASSETS, "print.png"))
    quadros = [cena(960, 600, balanco=i * 0.55, feitos=5 + (1 if i >= 8 else 0))
               for i in range(14)]
    quadros[0].save(os.path.join(ASSETS, "demo.gif"), save_all=True,
                    append_images=quadros[1:], duration=140, loop=0)
    print("assets gerados: print.png, demo.gif")


if __name__ == "__main__":
    main()
