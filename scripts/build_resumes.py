"""Generate three factual, single-column resumes from data/profile.json.

Requires reportlab. Optional --dependency-path can point at a local installation.
No claims or metrics are generated beyond the curated career record.
"""
import argparse
import json
from pathlib import Path
import sys
from xml.sax.saxutils import escape

parser = argparse.ArgumentParser()
parser.add_argument('--dependency-path')
args = parser.parse_args()
if args.dependency_path:
    sys.path.insert(0, str(Path(args.dependency_path).resolve()))

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, KeepTogether

ROOT = Path(__file__).resolve().parents[1]
data = json.loads((ROOT / 'data/profile.json').read_text(encoding='utf-8'))
OUT = ROOT / 'resumes'
OUT.mkdir(exist_ok=True)
ink = colors.HexColor('#17212b')
muted = colors.HexColor('#485565')
accent = colors.HexColor('#23725b')
styles = {
    'name': ParagraphStyle('name', fontName='Helvetica-Bold', fontSize=25, leading=28, textColor=ink, spaceAfter=5),
    'title': ParagraphStyle('title', fontName='Helvetica', fontSize=12, leading=16, textColor=accent, spaceAfter=7),
    'contact': ParagraphStyle('contact', fontName='Helvetica', fontSize=8.4, leading=12, textColor=muted, spaceAfter=3),
    'section': ParagraphStyle('section', fontName='Helvetica-Bold', fontSize=9, leading=12, textColor=accent, spaceBefore=13, spaceAfter=7, borderColor=colors.HexColor('#cbd6d3'), borderWidth=0, borderPadding=0),
    'body': ParagraphStyle('body', fontName='Helvetica', fontSize=9.3, leading=13.2, textColor=ink, spaceAfter=4),
    'job': ParagraphStyle('job', fontName='Helvetica-Bold', fontSize=10, leading=14, textColor=ink, spaceBefore=5, spaceAfter=1),
    'meta': ParagraphStyle('meta', fontName='Helvetica', fontSize=8.3, leading=12, textColor=muted, spaceAfter=4),
    'bullet': ParagraphStyle('bullet', fontName='Helvetica', fontSize=9.1, leading=13, textColor=ink, leftIndent=9, firstLineIndent=-9, spaceAfter=3),
}
def p(text, style='body'):
    return Paragraph(text, styles[style])
def safe(value):
    return escape(value)
def link(label, url):
    return f'<link href="{safe(url)}" color="#23725b">{safe(label)}</link>'

variants = {
    'Combined': {
        'title': 'AI Engineer & Full-Stack Developer',
        'summary': 'Software engineering graduate with experience in AI pattern-mining work and full-stack web development. Worked on an AGI system component at iCog Labs and built ERP software with Laravel, React, and Inertia at Recite Labs.',
        'skills': ['AI & data', 'Backend', 'Frontend', 'Data & tools'],
        'order': [0, 1, 2],
    },
    'Full-Stack': {
        'title': 'Full-Stack Developer',
        'summary': 'Full-stack developer with experience building Laravel and React applications, including ERP software with Inertia. Background in access controls, multitenancy, data flows, web development, and collaborative technical problem solving, alongside AI engineering experience.',
        'skills': ['Frontend', 'Backend', 'Data & tools', 'AI & data'],
        'order': [1, 0, 2],
    },
    'AI-Engineer': {
        'title': 'AI Engineer',
        'summary': 'AI engineer with experience working on a pattern-mining algorithm as a component of an AGI system at iCog Labs. Software engineering background spanning machine learning, deep learning, RAG, data science, and full-stack application development.',
        'skills': ['AI & data', 'Data & tools', 'Backend', 'Frontend'],
        'order': [0, 1, 2],
    },
}

for key, variant in variants.items():
    path = OUT / f'Basliel-Amsalu-{key}.pdf'
    doc = SimpleDocTemplate(str(path), pagesize=A4, rightMargin=43, leftMargin=43, topMargin=37, bottomMargin=34, title=f'{data["name"]} - {variant["title"]}', author=data['name'])
    story = [p(safe(data['name']), 'name'), p(safe(variant['title']), 'title')]
    story.append(p(f'{safe(data["location"])} | {link(data["email"], "mailto:"+data["email"])} | {safe(data["phone"])}', 'contact'))
    story.append(p(f'{link("GitHub: Basliel-Amsalu",data["github"])} &nbsp; | &nbsp; {link("LinkedIn: Basliel Amsalu",data["linkedin"])} &nbsp; | &nbsp; {link("Portfolio", "https://basliel-amsalu.github.io/basliel-portfolio/")}', 'contact'))
    story += [p('PROFILE', 'section'), p(safe(variant['summary']))]
    story.append(p('TECHNICAL SKILLS', 'section'))
    for category in variant['skills']:
        items = data['skills'][category]
        # Preserve supplied technologies while keeping the resume concise.
        story.append(p(f'<b>{safe(category)}:</b> {safe(", ".join(items))}'))
    story.append(p('PROFESSIONAL EXPERIENCE', 'section'))
    for index in variant['order']:
        job = data['experience'][index]
        block = [p(f'{safe(job["company"])} | {safe(job["role"])}', 'job'), p(f'{safe(job["dates"])} | {safe(job["location"])}', 'meta')]
        block.extend(p('- '+safe(item), 'bullet') for item in job['bullets'])
        story.append(KeepTogether(block))
    story.append(p('SELECTED PROJECTS', 'section'))
    for project in data['resumeProjects']:
        label = link(project['name'],project['url']) if project['url'] else safe(project['name'])
        story.append(KeepTogether([p(f'<b>{label}</b> | {safe(project["dates"])}', 'job'), p(safe(project['stack']), 'meta'), p(safe(project['description']))]))
    edu = data['education']
    story += [p('EDUCATION & CERTIFICATION', 'section'), p(f'<b>{safe(edu["degree"])}</b> | {safe(edu["dates"])}'), p(f'{safe(edu["institution"])} | GPA: {safe(edu["gpa"])}', 'meta'), p(link(data['certificate']['name'],data['certificate']['url'])+' | Coursera', 'meta')]
    doc.build(story)
    print(path)
