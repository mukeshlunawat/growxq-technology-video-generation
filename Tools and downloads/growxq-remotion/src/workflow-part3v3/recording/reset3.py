import json, datetime, urllib.request, sys
K=open('/home/user/p3/.apikey').read().strip(); INV=open('/home/user/p3/invid.txt').read().strip()
B='http://127.0.0.1:5678/api/v1'
def api(m,p,d=None):
    r=urllib.request.Request(B+p,method=m,headers={'X-N8N-API-KEY':K,'content-type':'application/json'},data=json.dumps(d).encode() if d is not None else None)
    return json.loads(urllib.request.urlopen(r).read() or b'null')
t=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=5,minutes=30))).date()
f=lambda n:(t+datetime.timedelta(days=n)).isoformat()
api('DELETE',f'/data-tables/{INV}/rows/clear')
rows=[
 dict(invoice='INV-101',client='Aarav Engineering',email='accounts@aarav-eng.example',amount=120000,due_date=f(3),status='unpaid',reminder_1='',reminder_2='',reminder_3=''),
 dict(invoice='INV-102',client='Kaveri Textiles',email='finance@kaveri-tex.example',amount=85000,due_date=f(0),status='unpaid',reminder_1='sent',reminder_2='',reminder_3=''),
 dict(invoice='INV-103',client='Nilgiri Pharma',email='ap@nilgiri-pharma.example',amount=240000,due_date=f(-7),status='unpaid',reminder_1='sent',reminder_2='sent',reminder_3=''),
 dict(invoice='INV-104',client='Sahyadri Foods',email='accounts@sahyadri-foods.example',amount=60000,due_date=f(3),status='paid',reminder_1='',reminder_2='',reminder_3=''),
 dict(invoice='INV-105',client='Coastal Logistics',email='billing@coastal-log.example',amount=175000,due_date=f(16),status='unpaid',reminder_1='',reminder_2='',reminder_3=''),
]
print(api('POST',f'/data-tables/{INV}/rows',{'data':rows,'returnType':'count'}))
urllib.request.urlopen(urllib.request.Request('http://127.0.0.1:8025/api/v1/messages',method='DELETE'))
if 'keepexec' not in sys.argv:
    for e in api('GET','/executions?limit=200')['data']: api('DELETE',f"/executions/{e['id']}")
print('reset',t)
