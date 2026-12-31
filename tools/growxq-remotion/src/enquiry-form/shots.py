#!/usr/bin/env python3
# Writes shots.json. Shot: take, from, to, at (scene s), dur, view [x, y, w], hide the redrawn pointer, private areas painted over in the bake [[x, y, w, h, colour]]
import json
F=[0,0,1920]; H=[0,0,1300]; D=[230,120,1500]; W=[240,100,1440]; C=[240,375,1280]; P=[640,0,1280]
URL=[[324,836,328,112,'white']]; CLOCK=[[503,840,150,34,'0xF5F5F5']]; WHEN=[[704,308,84,34,'white']]
S={1:[('s8-form',9.2,15.4,8.2,4.35,[0,0,1900],0)],
4:[('sheet',.6,5.2,0,3.3,F,0),('sheet',5.9,7.0,3.3,2.0,H,0),('sheet',7.0,13.1,5.3,4.5,H,0),('sheet',16.4,18.4,10.5,2.0,H,0),('sheet',19.9,21.6,12.5,1.8,H,0),
 ('script',0,.3,14.6,3.9,H,1),('script',1.0,3.4,18.5,1.75,H,1),('script',3.4,5.5,20.25,3.35,H,1),('script',6.9,11.0,23.6,3.0,H,1),('script',12.7,15.5,26.6,2.3,H,1),('script',18.7,21.8,28.9,3.1,H,0)],
5:[('deploy',0,.02,0,.5,F,0),('deploy',0,2.2,.5,1.7,F,0),('deploy',3.6,6,2.2,2.2,F,0),('deploy',15.1,17.6,4.4,1.9,D,0),('deploy',18.1,21,6.3,2.4,D,0),
 ('deploy',33.2,34.4,12.7,2.7,D,0),('deploy',35.2,36.9,15.4,1.3,D,0),('deploy',38.4,39.9,16.7,1.3,D,0),('deploy',40.5,41,18.0,2.5,D,1),('deploy',55,57,20.5,1.7,D,0),('deploy',64.7,66.4,22.2,1.9,D,0),
 ('permission',0,.35,24.1,6.55,W,1),('permission',.3,.7,30.65,.7,W,0),('permission',2.5,3.4,31.35,.9,W,1),('permission',20.6,23,32.25,2.0,W,0),('permission',27.4,28.2,34.25,1.65,[240,180,1440],0),
 ('deploy',144.6,148,35.9,4.5,D,0,WHEN)],
6:[('lovable',2.6,4.55,0,2.6,F,0),('lovable',4.6,7,2.6,3.3,C,1,URL),('lovable',84.2,85.35,5.9,1.0,C,0,URL),('lovable',150,156,6.9,1.7,F,1),('lovable',217,219,8.6,2.35,F,1,CLOCK),
 ('publish',0,2.4,10.95,3.0,F,0,CLOCK),('publish',16.6,18.4,13.95,1.6,P,0,CLOCK),('publish',29.7,31.5,15.55,1.2,P,1,CLOCK)]}
json.dump({f'scene{n}':[{'take':q[0],'from':q[1],'to':q[2],'at':q[3],'dur':q[4],'view':q[5],**({'hide':1} if q[6] else {}),**({'mask':q[7]} if len(q)>7 else {}),**({'wait':1} if (q[0],q[1])==('lovable',150) else {})} for q in l] for n,l in S.items()},open('src/enquiry-form/shots.json','w'),indent=1)
