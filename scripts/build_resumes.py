"""Designed, role-specific resumes from a shared factual career record.

Requires reportlab. Pass --dependency-path for a checkout-local installation.
The sidebar and main column have explicit overflow checks.
"""
import argparse
import json
from pathlib import Path
import sys
from io import BytesIO
from xml.sax.saxutils import escape

parser = argparse.ArgumentParser()
parser.add_argument('--dependency-path')
parser.add_argument('--variant', action='append', choices=['Combined', 'Full-Stack', 'AI-Engineer'],
                    help='Regenerate only the requested resume variant; repeat to select more than one.')
args = parser.parse_args()
if args.dependency_path:
    sys.path.insert(0, str(Path(args.dependency_path).resolve()))
from reportlab.pdfgen import canvas
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import Paragraph
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import ImageReader
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
data = json.loads((ROOT / 'data/profile.json').read_text(encoding='utf-8'))
OUT = ROOT / 'resumes'
OUT.mkdir(exist_ok=True)
regular, bold = 'Helvetica', 'Helvetica-Bold'
fonts = Path('C:/Windows/Fonts')
if (fonts / 'segoeui.ttf').exists() and (fonts / 'segoeuib.ttf').exists():
    pdfmetrics.registerFont(TTFont('Segoe', str(fonts / 'segoeui.ttf')))
    pdfmetrics.registerFont(TTFont('SegoeBold', str(fonts / 'segoeuib.ttf')))
    pdfmetrics.registerFontFamily('Segoe', normal='Segoe', bold='SegoeBold', italic='Segoe', boldItalic='SegoeBold')
    regular, bold = 'Segoe', 'SegoeBold'
INK = colors.HexColor('#17242f')
MUTED = colors.HexColor('#536271')
NAVY = colors.HexColor('#15232e')
MINT = colors.HexColor('#c0ec9b')
GREEN = colors.HexColor('#337653')
PALE = colors.HexColor('#b8c7d2')
WHITE = colors.white
W, H = A4
SIDE = 181
X = 211
WIDTH = W - X - 32

# Optimize only the embedded PDF representation; retain the supplied PNG asset.
portrait = Image.open(ROOT / 'assets/basliel.png').convert('RGB')
portrait.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
portrait_bytes = BytesIO()
portrait.save(portrait_bytes, format='JPEG', quality=90, optimize=True)
portrait_bytes.seek(0)
portrait_reader = ImageReader(portrait_bytes)


def safe(value):
    return escape(value)


def para(c, text, x, top, width, size=9.5, leading=13.4, color=INK, strong=False):
    style = ParagraphStyle('p', fontName=bold if strong else regular, fontSize=size, leading=leading, textColor=color)
    item = Paragraph(text, style)
    _, height = item.wrap(width, 900)
    item.drawOn(c, x, top - height)
    return top - height


def section(c, label, top):
    c.setFillColor(GREEN)
    c.setFont(bold, 8.4)
    c.drawString(X, top, label)
    c.setStrokeColor(colors.HexColor('#cfdbd6'))
    c.setLineWidth(.5)
    c.line(X, top - 7, X + WIDTH, top - 7)
    return top - 20


def side_heading(c, label, top):
    c.setFillColor(MINT)
    c.setFont(bold, 8)
    c.drawString(26, top, label)
    return top - 15


def sidebar(c, variant):
    c.setFillColor(NAVY)
    c.rect(0, 0, SIDE, H, stroke=0, fill=1)
    c.setFillColor(MINT)
    c.rect(0, H - 8, SIDE, 8, stroke=0, fill=1)
    # The PDF clipping path frames the portrait without altering the source asset.
    image = portrait_reader
    iw, ih = image.getSize()
    px, py, pw, ph = 26, H - 175, 129, 133
    scale = max(pw / iw, ph / ih) * 1.65
    c.saveState()
    clip = c.beginPath()
    clip.roundRect(px, py, pw, ph, 9)
    c.clipPath(clip, stroke=0, fill=0)
    c.drawImage(image, px + pw / 2 - iw * scale * .5,
                py + ph / 2 - ih * scale * .62,
                width=iw * scale, height=ih * scale, mask='auto')
    c.restoreState()
    y = H - 201
    y = side_heading(c, 'CONTACT', y)
    contacts = [
        (data['location'], None),
        (data['email'], 'mailto:' + data['email']),
        (data['phone'], 'tel:+251953920776'),
        ('GitHub / Basliel-Amsalu', data['github']),
        ('LinkedIn / Basliel Amsalu', data['linkedin']),
        ('Explore my portfolio', 'https://basliel-amsalu.github.io/basliel-portfolio/'),
    ]
    for label, url in contacts:
        text = safe(label)
        if url:
            text = f'<link href="{safe(url)}" color="#e4edf3">{text}</link>'
        y = para(c, text, 26, y, 130, 8.5, 12.5, WHITE) - 9
    y -= 13
    y = side_heading(c, 'CORE TOOLKIT', y)
    for label, skills in variant['toolkit']:
        y = para(c, safe(label.upper()), 26, y, 129, 7.5, 11, MINT, True) - 5
        y = para(c, safe(skills), 26, y, 129, 8.6, 12.5, PALE) - 15
    y -= 6
    y = side_heading(c, 'EDUCATION', y)
    y = para(c, 'B.Sc. Software Engineering', 26, y, 129, 9.3, 13, WHITE, True) - 5
    y = para(c, 'Addis Ababa Institute of Technology<br/>Addis Ababa University', 26, y, 129, 8.5, 12.5, PALE) - 7
    y = para(c, '2021 - 2025<br/>GPA 3.6', 26, y, 129, 8.5, 12.5, PALE) - 23
    y = side_heading(c, 'CERTIFICATION', y)
    y = para(c, f'<link href="{data["certificate"]["url"]}" color="#e4edf3">Developing Front-End Apps with React</link>', 26, y, 129, 8.4, 12, WHITE) - 4
    y = para(c, 'Coursera', 26, y, 129, 8.2, 11, PALE)
    assert y > 24, f'Sidebar overflow: {variant["title"]}, bottom {y}'


variants = {
    'Combined': {
        'title': 'AI Engineer & Full-Stack Developer',
        'specialty': 'INTELLIGENCE / APPLICATIONS',
        'summary': 'AI engineer and full-stack developer working across symbolic intelligence and web applications. Contributed to AGI pattern mining at iCog Labs and built Laravel/React ERP software at Recite Labs.',
        'projects': ['issue-atlas', 'model-lens'],
        'toolkit': [('Applications', 'React, TypeScript, Laravel, Inertia, Express.js'), ('AI & data', 'Machine learning, RAG, pattern mining, data science'), ('Data & workflow', 'MySQL, MongoDB, Neo4j, Git')],
    },
    'Full-Stack': {
        'title': 'Full-Stack Developer',
        'specialty': 'INTERFACES / SYSTEMS',
        'summary': 'Full-stack developer building connected web experiences with Laravel, React, and TypeScript. Experience in ERP workflows, multitenancy, access controls, and frontend/backend integration, with additional AI engineering experience.',
        'projects': ['issue-atlas', 'qurve'],
        'toolkit': [('Frontend', 'React, TypeScript, Next.js, Remix, Tailwind CSS, Redux Toolkit'), ('Backend', 'Laravel, Inertia, Express.js, Nest.js, Django'), ('Data & workflow', 'MySQL, MongoDB, Neo4j, Git')],
    },
    'AI-Engineer': {
        'title': 'AI Engineer',
        'specialty': 'SYMBOLIC AI / APPLIED ML',
        'summary': 'AI engineer working on pattern mining within an AGI system at iCog Labs. Builds practical tools for document retrieval and model evaluation, supported by a software engineering background in full-stack applications.',
        'projects': ['model-lens', 'simple-rag'],
        'toolkit': [('AI foundations', 'Machine learning, deep learning, pattern mining, data science'), ('Applied systems', 'RAG, document retrieval, embeddings, ChromaDB'), ('Engineering', 'Python, React, Laravel, MongoDB, Neo4j, Git')],
    },
}
projects = {p['id']: p for p in data['resumeProjects']}

for key, variant in variants.items():
    if args.variant and key not in args.variant:
        continue
    path = OUT / f'Basliel-Amsalu-{key}.pdf'
    c = canvas.Canvas(str(path), pagesize=A4, pageCompression=1)
    c.setTitle(f'{data["name"]} | {variant["title"]}')
    c.setAuthor(data['name'])
    c.setSubject('Professional experience and selected engineering projects')
    sidebar(c, variant)
    c.setFillColor(GREEN)
    c.setFont(bold, 8)
    c.drawString(X, H - 44, variant['specialty'])
    c.setFillColor(INK)
    c.setFont(bold, 32)
    c.drawString(X - 1, H - 87, 'Basliel')
    c.drawString(X - 1, H - 122, 'Amsalu')
    y = para(c, safe(variant['title']), X, H - 137, WIDTH, 13, 18, GREEN)
    y -= 13
    y = para(c, safe(variant['summary']), X, y, WIDTH, 9.7, 14.2)
    y -= 23
    y = section(c, 'PROFESSIONAL EXPERIENCE', y)
    for job in data['experience']:
        y = para(c, safe(job['company']), X, y, WIDTH, 11, 15, INK, True) - 2
        y = para(c, f'<b>{safe(job["role"])}</b> / {safe(job["dates"])}', X, y, WIDTH, 8.2, 12, GREEN) - 6
        for bullet in job['bullets']:
            c.setFillColor(GREEN)
            c.circle(X + 2, y - 5, 1.3, fill=1, stroke=0)
            y = para(c, safe(bullet), X + 11, y, WIDTH - 11, 9.1, 12.8) - 4
        y -= 9
    y -= 2
    y = section(c, 'SELECTED PROJECTS', y)
    for project_id in variant['projects']:
        project = projects[project_id]
        y = para(c, f'<link href="{safe(project["url"])}" color="#17242f"><b>{safe(project["name"])}</b></link>', X, y, WIDTH, 11, 15) - 2
        y = para(c, safe(project['stack']), X, y, WIDTH, 8.2, 11.5, GREEN) - 5
        y = para(c, safe(project['description']), X, y, WIDTH, 9.2, 13) - 13
    assert y > 35, f'Main column overflow: {key}, bottom {y}'
    c.setStrokeColor(colors.HexColor('#d3ddd9'))
    c.line(X, 32, W - 32, 32)
    c.setFillColor(MUTED)
    c.setFont(regular, 7)
    c.drawString(X, 20, 'BASLIEL AMSALU / ' + variant['title'].upper())
    c.save()
    print(f'{path.name} | main bottom={y:.1f}pt')
