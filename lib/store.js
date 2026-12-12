const db = {
 shipments: [
  {id:"SHP-1001",trackingNo:"RS-2026-1001",customer:"Acme Retail",origin:"Bhopal",destination:"Indore",status:"In Transit",priority:"Normal",expectedDate:"2026-12-14"},
  {id:"SHP-1002",trackingNo:"RS-2026-1002",customer:"Nova Stores",origin:"Bina",destination:"Bhopal",status:"Pending",priority:"High",expectedDate:"2026-12-13"}
 ],
 fleet: [
  {id:"VEH-001",vehicleNo:"MP04 AB 1234",type:"Truck",capacity:"8 Ton",status:"Available",currentLocation:"Bhopal"},
  {id:"VEH-002",vehicleNo:"MP15 CD 5678",type:"Van",capacity:"2 Ton",status:"On Trip",currentLocation:"Indore"}
 ],
 drivers: [
  {id:"DRV-001",name:"Amit Sharma",phone:"9876543210",licenseNo:"MP-DRV-1001",status:"Available",assignedVehicle:"MP04 AB 1234"},
  {id:"DRV-002",name:"Ravi Verma",phone:"9876543211",licenseNo:"MP-DRV-1002",status:"On Duty",assignedVehicle:"MP15 CD 5678"}
 ],
 warehouse: [{id:"WH-001",name:"Bhopal Central Warehouse",location:"Bhopal",manager:"S. Patel",capacity:"75%",status:"Operational"}],
 routes: [{id:"RTE-001",routeName:"Bhopal → Indore",start:"Bhopal",end:"Indore",distance:"195 km",estimatedTime:"4 hr",status:"Planned"}],
 gps: [{id:"GPS-001",shipment:"RS-2026-1001",vehicle:"MP04 AB 1234",latitude:"23.2599",longitude:"77.4126",eventTime:"2026-12-12 10:30",source:"Simulated GPS"}],
 dispatch: [{id:"DSP-001",shipment:"RS-2026-1001",driver:"Amit Sharma",vehicle:"MP04 AB 1234",route:"Bhopal → Indore",status:"Dispatched"}],
 proof: [{id:"POD-001",shipment:"RS-2026-1001",receiver:"Karan Mehta",deliveryStatus:"Delivered",receivedAt:"2026-12-11 16:20",remarks:"Received in good condition"}],
 maintenance: [{id:"MNT-001",vehicle:"MP15 CD 5678",serviceType:"Routine service",dueDate:"2026-12-20",status:"Scheduled"}],
 notifications: [{id:"NTF-001",recipient:"Acme Retail",channel:"Email (Demo)",message:"Shipment RS-2026-1001 is in transit.",status:"Sent (Mock)"}]
};
const names=Object.keys(db);
export function getModules(){return names;}
export function getAll(m){return names.includes(m)?db[m]:null;}
export function getById(m,id){const a=getAll(m);return a?a.find(x=>x.id===id)||null:null;}
export function create(m,p){const a=getAll(m);if(!a)return null;const r={...p,id:`${m.slice(0,3).toUpperCase()}-${Date.now()}`};a.unshift(r);return r;}
export function update(m,id,p){const a=getAll(m);if(!a)return null;const i=a.findIndex(x=>x.id===id);if(i<0)return undefined;a[i]={...a[i],...p,id};return a[i];}
export function deleteById(m,id){const a=getAll(m);if(!a)return null;const i=a.findIndex(x=>x.id===id);if(i<0)return false;a.splice(i,1);return true;}
export function getDashboard(){return {shipments:db.shipments.length,vehicles:db.fleet.length,drivers:db.drivers.length,inTransit:db.shipments.filter(x=>x.status==="In Transit").length,pending:db.shipments.filter(x=>x.status==="Pending").length,maintenance:db.maintenance.filter(x=>x.status!=="Completed").length,recent:db.shipments.slice(0,5)};}
