#!/usr/bin/env python3
# Writes shots.json: [take, from, to, at (scene s), seconds on screen, view [x, y, w], hide the redrawn pointer]
import json
U=[0,68,2560]; A=[0,0,1920]; P=[320,250,1280]; X=[8,64,2544]
S={3:[('ask-table',.6,3.6,0,2.0,A,0),('ask-table',3.6,5.9,2.0,2.39,P,1),('ask-table',7.6,8.9,4.39,4.9,P,1),
 ('excel-digit',11.7,13.5,9.29,2.65,[50,415,1420],1),('excel-digit',15.7,16.8,11.94,.9,[50,415,1420],1),('excel-digit',18.6,20.4,12.84,2.7,[50,415,1420],1),
 ('ask-table',11.95,12.05,15.54,2.95,P,1),('ask-table',19.95,20.05,18.49,6.65,P,1),('ask-table',24.3,25.6,25.14,3.85,P,1),('ask-table',26.6,30.2,28.99,3.0,A,0)],
4:[('ask-table',50.9,62.0,0,4.45,[250,0,1400],1)],
5:[('use-table',17.1,17.5,0,5.3,U,1),('use-table',1.6,4.9,5.3,3.7,U,0),('use-table',4.9,5.4,9.0,3.4,U,0),('use-table',5.4,9.2,12.4,2.9,U,1),('use-table',9.2,9.3,15.3,3.65,U,1),('use-table',9.4,12.6,18.95,2.35,U,1)],
6:[('use-table',17.1,17.4,0,2.9,U,1),('use-table',17.4,18.2,2.9,1.85,U,1),('use-table',18.3,22.6,4.75,3.0,U,1),
 ('excel',8.5,11.4,7.75,2.95,X,1),('excel',16.12,16.2,10.7,1.4,[885,430,1660],1),('excel',21.0,21.08,12.1,2.35,[816,553,1736],1),
 ('excel',25.0,27.6,14.45,1.25,X,1),('excel',32.0,33.1,15.7,1.2,X,1),('excel',34.2,37.6,16.9,3.16,X,1)],
7:[('change-table',.8,4.4,0,1.5,A,0),('change-table',4.4,17.4,1.5,3.6,[290,309,1400],0),('change-table',17.6,18.4,5.1,1.95,[290,309,1400],1),
 ('use-table',28.3,32.0,9.4,3.3,U,0),('use-table',33.8,36.0,12.7,2.2,U,1),('use-table',37.2,39.6,14.9,2.2,U,1),('use-table',39.6,44.8,17.1,8.6,[730,68,1830],1)]}
json.dump({f'scene{n}':[{'take':t,'from':a,'to':b,'at':at,'dur':d,'view':v,**({'hide':1} if h else {}),**({'lag':-.6} if t=='use-table' else {})} for t,a,b,at,d,v,h in l] for n,l in S.items()},open('src/chrome-extension/shots.json','w'),indent=1)
