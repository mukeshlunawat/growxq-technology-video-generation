import json, uuid, sys
INV, CRED = open('/home/user/p3/invid.txt').read().strip(), "lLduO1vspJmkPdAb"
def u(): return str(uuid.uuid4())
def dt(id_): return {"__rl": True, "mode": "list", "value": id_, "cachedResultName": "Invoice tracker", "cachedResultUrl": f"/projects/x/datatables/{id_}"}
def cond(left, op, right=None, typ="string", single=False):
    c = {"id": u(), "leftValue": left, "rightValue": "" if right is None else right, "operator": {"type": typ, "operation": op}}
    if single: c["operator"]["singleValue"] = True
    return c
def ifp(days, n):
    return {"conditions": {"options": {"caseSensitive": True, "leftValue": "", "typeValidation": "loose", "version": 2}, "combinator": "and",
      "conditions": [cond("={{ $json.status }}", "equals", "unpaid"),
                     cond("={{ $json.days_to_due }}", "equals", days, "number"),
                     cond(f"={{{{ $json.reminder_{n} }}}}", "empty", None, "string", True)]}, "options": {}}
D = "$('Days to due').item.json"
msgs = {
 1: ("=Friendly reminder: invoice {{ $json.invoice }} is due in 3 days", "A quick heads-up that invoice {{ $json.invoice }} is due in 3 days."),
 2: ("=Payment due today: invoice {{ $json.invoice }}", "Invoice {{ $json.invoice }} is due today."),
 3: ("=Payment overdue: invoice {{ $json.invoice }}", "Invoice {{ $json.invoice }} is now 7 days overdue. Please arrange payment this week."),
}
def body(line): return f"""=Hello {{{{ $json.client }}}} team,

{line}

Amount: Rs {{{{ $json.amount.toLocaleString('en-IN') }}}}
Due date: {{{{ DateTime.fromISO($json.due_date).toFormat('d LLL yyyy') }}}}

Thank you,
Accounts team"""
label = {1: "Reminder 1: 3 days before?", 2: "Reminder 2: due today?", 3: "Reminder 3: 7 days late?"}
days = {1: 3, 2: 0, 3: -7}
nodes = [
 {"id": u(), "name": "Every day", "type": "n8n-nodes-base.scheduleTrigger", "typeVersion": 1.2, "position": [0, 300],
  "parameters": {"rule": {"interval": [{"triggerAtHour": 9}]}}},
 {"id": u(), "name": "Read invoices", "type": "n8n-nodes-base.dataTable", "typeVersion": 1.1, "position": [220, 300],
  "parameters": {"resource": "row", "operation": "get", "dataTableId": dt(INV), "returnAll": True}},
 {"id": u(), "name": "Days to due", "type": "n8n-nodes-base.set", "typeVersion": 3.4, "position": [440, 300],
  "parameters": {"assignments": {"assignments": [
     {"id": u(), "name": "days_to_due", "value": "={{ Math.round(DateTime.fromISO($json.due_date).diff($today, 'days').days) }}", "type": "number"},
     {"id": u(), "name": "today", "value": "={{ $today.toISODate() }}", "type": "string"}]},
   "includeOtherFields": True, "options": {}}},
]
for n, y in ((1, 80), (2, 300), (3, 520)):
    nodes += [
     {"id": u(), "name": label[n], "type": "n8n-nodes-base.if", "typeVersion": 2.2, "position": [700, y], "parameters": ifp(days[n], n)},
     {"id": u(), "name": f"Email reminder {n}", "type": "n8n-nodes-base.emailSend", "typeVersion": 2.1, "position": [960, y - 20],
      "parameters": {"fromEmail": "accounts@growxq-demo.example", "toEmail": "={{ $json.email }}", "subject": msgs[n][0], "emailFormat": "text", "text": body(msgs[n][1]), "options": {"appendAttribution": False}},
      "credentials": {"smtp": {"id": CRED, "name": "Test mailbox"}}},
     {"id": u(), "name": f"Record reminder {n}", "type": "n8n-nodes-base.dataTable", "typeVersion": 1.1, "position": [1200, y - 20],
      "parameters": {"resource": "row", "operation": "update", "dataTableId": dt(INV), "matchType": "allConditions",
       "filters": {"conditions": [{"keyName": "invoice", "condition": "eq", "keyValue": f"={{{{ {D}.invoice }}}}"}]},
       "columns": {"mappingMode": "defineBelow", "value": {f"reminder_{n}": f"={{{{ {D}.today }}}}"}, "matchingColumns": [],
         "schema": [{"id": c, "displayName": c, "required": False, "defaultMatch": False, "display": True, "type": "number" if c == "amount" else "string", "canBeUsedToMatch": True, **({} if c == f"reminder_{n}" else {"removed": True})} for c in ["invoice","client","amount","due_date","status","reminder_1","reminder_2","reminder_3","email"]],
         "attemptToConvertTypes": False, "convertFieldsToString": False}, "options": {}}},
    ]
conns = {"Every day": {"main": [[{"node": "Read invoices", "type": "main", "index": 0}]]},
         "Read invoices": {"main": [[{"node": "Days to due", "type": "main", "index": 0}]]},
         "Days to due": {"main": [[{"node": label[n], "type": "main", "index": 0} for n in (1, 2, 3)]]}}
for n in (1, 2, 3):
    conns[label[n]] = {"main": [[{"node": f"Email reminder {n}", "type": "main", "index": 0}], []]}
    conns[f"Email reminder {n}"] = {"main": [[{"node": f"Record reminder {n}", "type": "main", "index": 0}]]}
wf = {"name": "Invoice reminders", "nodes": nodes, "connections": conns, "settings": {"executionOrder": "v1", "timezone": "Asia/Kolkata"}}
json.dump(wf, open('/home/user/p3/v2/workflow.json', 'w'), indent=1)
print("ok", len(nodes))
