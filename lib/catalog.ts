/** Central editable treatment catalogue. All prices are intentionally null until the shop confirms them. */
export type TreatmentCategory='makeup'|'hair'|'nails'|'pedicure'|'lashes';
export type Treatment={id:string;category:TreatmentCategory;name:string;description:string;priceNgn:number|null;confirmed:boolean;durationMin:number|null;image:string};
export const treatmentCategories:{id:TreatmentCategory;name:string;description:string}[]=[
 {id:'makeup',name:'Makeup',description:'Everyday, occasion and bridal beauty'},
 {id:'hair',name:'Hair',description:'Hairstyling and installations'},
 {id:'nails',name:'Nails & Manicure',description:'Hand care and finished nail looks'},
 {id:'pedicure',name:'Pedicure',description:'Feet and nail care'},
 {id:'lashes',name:'Lashes',description:'Lash styling and enhancements'}
];
/** 'confirmed' means confirmed in the initial studio brief; later additions need verification. */
export const treatments:Treatment[]=[
 {id:'everyday-makeup',category:'makeup',name:'Everyday Makeup',description:'A polished, everyday beauty look.',priceNgn:null,confirmed:true,durationMin:null,image:'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80'},
 {id:'soft-glam',category:'makeup',name:'Soft Glam Makeup',description:'Softly defined makeup for an occasion.',priceNgn:null,confirmed:true,durationMin:null,image:'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80'},
 {id:'full-glam',category:'makeup',name:'Full Glam Makeup',description:'Statement makeup for an event or shoot.',priceNgn:null,confirmed:true,durationMin:null,image:'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=80'},
 {id:'bridal-makeup',category:'makeup',name:'Bridal Makeup',description:'A bridal look planned for your celebration.',priceNgn:null,confirmed:true,durationMin:null,image:'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=900&q=80'},
 {id:'hairstyling',category:'hair',name:'Hair Styling',description:'Hair styling tailored to your preference.',priceNgn:null,confirmed:true,durationMin:null,image:'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80'},
 {id:'hair-installation',category:'hair',name:'Hair Installation',description:'Hair installation with styling details discussed during consultation.',priceNgn:null,confirmed:true,durationMin:null,image:'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80'},
 {id:'hair-braiding',category:'hair',name:'Hair Braiding',description:'Braided hairstyles, subject to service confirmation.',priceNgn:null,confirmed:false,durationMin:null,image:'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=900&q=80'},
 {id:'classic-manicure',category:'nails',name:'Classic Manicure',description:'Nail shaping and manicure care.',priceNgn:null,confirmed:true,durationMin:null,image:'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=80'},
 {id:'nail-styling',category:'nails',name:'Nail Styling',description:'Finished nail looks to suit your style.',priceNgn:null,confirmed:true,durationMin:null,image:'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=80'},
 {id:'gel-manicure',category:'nails',name:'Gel Manicure',description:'Gel finish, subject to service confirmation.',priceNgn:null,confirmed:false,durationMin:null,image:'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=900&q=80'},
 {id:'nail-art',category:'nails',name:'Nail Art',description:'Decorative nail designs, subject to service confirmation.',priceNgn:null,confirmed:false,durationMin:null,image:'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=80'},
 {id:'classic-pedicure',category:'pedicure',name:'Pedicure',description:'Professional foot and nail care.',priceNgn:null,confirmed:true,durationMin:null,image:'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=900&q=80'},
 {id:'foot-care',category:'pedicure',name:'Foot Care',description:'Additional foot-care treatment, as discussed with the studio.',priceNgn:null,confirmed:true,durationMin:null,image:'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=80'},
 {id:'lash-installation',category:'lashes',name:'Eyelash Installation',description:'Lash application; please confirm the type and availability.',priceNgn:null,confirmed:false,durationMin:null,image:'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=80'},
 {id:'lash-refill',category:'lashes',name:'Lash Refill',description:'Maintenance for installed lashes; subject to confirmation.',priceNgn:null,confirmed:false,durationMin:null,image:'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=80'}
];
export function formatNaira(price:number|null){return price===null?'Price to be confirmed':new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN',maximumFractionDigits:0}).format(price)}
export function quoteTreatments(ids:string[]){const chosen=ids.map(id=>treatments.find(s=>s.id===id)).filter((s):s is Treatment=>Boolean(s));const knownTotal=chosen.reduce((sum,s)=>sum+(s.priceNgn??0),0);return {chosen,knownTotal,isComplete:chosen.length>0&&chosen.every(s=>s.priceNgn!==null)}}
