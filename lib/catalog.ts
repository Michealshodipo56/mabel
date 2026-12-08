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
 {id:'everyday-makeup',category:'makeup',name:'Everyday Makeup',description:'A polished, everyday beauty look.',priceNgn:null,confirmed:true,durationMin:null,image:'https://images.pexels.com/photos/6953622/pexels-photo-6953622.jpeg?auto=compress&cs=tinysrgb&w=900'},
 {id:'soft-glam',category:'makeup',name:'Soft Glam Makeup',description:'Softly defined makeup for an occasion.',priceNgn:null,confirmed:true,durationMin:null,image:'https://images.pexels.com/photos/32117490/pexels-photo-32117490.jpeg?auto=compress&cs=tinysrgb&w=900'},
 {id:'full-glam',category:'makeup',name:'Full Glam Makeup',description:'Statement makeup for an event or shoot.',priceNgn:null,confirmed:true,durationMin:null,image:'https://images.pexels.com/photos/31141635/pexels-photo-31141635.jpeg?auto=compress&cs=tinysrgb&w=900'},
 {id:'bridal-makeup',category:'makeup',name:'Bridal Makeup',description:'A bridal look planned for your celebration.',priceNgn:null,confirmed:true,durationMin:null,image:'https://images.pexels.com/photos/37710475/pexels-photo-37710475.jpeg?auto=compress&cs=tinysrgb&w=900'},
 {id:'hairstyling',category:'hair',name:'Hair Styling',description:'Hair styling tailored to your preference.',priceNgn:null,confirmed:true,durationMin:null,image:'https://images.pexels.com/photos/14615063/pexels-photo-14615063.jpeg?auto=compress&cs=tinysrgb&w=900'},
 {id:'hair-installation',category:'hair',name:'Hair Installation',description:'Hair installation with styling details discussed during consultation.',priceNgn:null,confirmed:true,durationMin:null,image:'https://images.pexels.com/photos/20853654/pexels-photo-20853654.jpeg?auto=compress&cs=tinysrgb&w=900'},
 {id:'hair-braiding',category:'hair',name:'Hair Braiding',description:'Braided hairstyles, subject to service confirmation.',priceNgn:null,confirmed:false,durationMin:null,image:'https://images.pexels.com/photos/36441633/pexels-photo-36441633.jpeg?auto=compress&cs=tinysrgb&w=900'},
 {id:'classic-manicure',category:'nails',name:'Classic Manicure',description:'Nail shaping and manicure care.',priceNgn:null,confirmed:true,durationMin:null,image:'https://images.pexels.com/photos/6135695/pexels-photo-6135695.jpeg?auto=compress&cs=tinysrgb&w=900'},
 {id:'nail-styling',category:'nails',name:'Nail Styling',description:'Finished nail looks to suit your style.',priceNgn:null,confirmed:true,durationMin:null,image:'https://images.pexels.com/photos/34930140/pexels-photo-34930140.jpeg?auto=compress&cs=tinysrgb&w=900'},
 {id:'gel-manicure',category:'nails',name:'Gel Manicure',description:'Gel finish, subject to service confirmation.',priceNgn:null,confirmed:false,durationMin:null,image:'https://images.pexels.com/photos/34930161/pexels-photo-34930161.jpeg?auto=compress&cs=tinysrgb&w=900'},
 {id:'nail-art',category:'nails',name:'Nail Art',description:'Decorative nail designs, subject to service confirmation.',priceNgn:null,confirmed:false,durationMin:null,image:'https://images.pexels.com/photos/6135686/pexels-photo-6135686.jpeg?auto=compress&cs=tinysrgb&w=900'},
 {id:'classic-pedicure',category:'pedicure',name:'Pedicure',description:'Professional foot and nail care.',priceNgn:null,confirmed:true,durationMin:null,image:'https://images.pexels.com/photos/34930123/pexels-photo-34930123.jpeg?auto=compress&cs=tinysrgb&w=900'},
 {id:'foot-care',category:'pedicure',name:'Foot Care',description:'Additional foot-care treatment, as discussed with the studio.',priceNgn:null,confirmed:true,durationMin:null,image:'https://images.pexels.com/photos/34930127/pexels-photo-34930127.jpeg?auto=compress&cs=tinysrgb&w=900'},
 {id:'lash-installation',category:'lashes',name:'Eyelash Installation',description:'Lash application; please confirm the type and availability.',priceNgn:null,confirmed:true,durationMin:null,image:'https://images.pexels.com/photos/5128233/pexels-photo-5128233.jpeg?auto=compress&cs=tinysrgb&w=900'},
 {id:'lash-refill',category:'lashes',name:'Lash Refill',description:'Maintenance for installed lashes; subject to confirmation.',priceNgn:null,confirmed:false,durationMin:null,image:'https://images.pexels.com/photos/5128235/pexels-photo-5128235.jpeg?auto=compress&cs=tinysrgb&w=900'}
];
export function formatNaira(price:number|null){return price===null?'Price to be confirmed':new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN',maximumFractionDigits:0}).format(price)}
export function quoteTreatments(ids:string[]){const chosen=ids.map(id=>treatments.find(s=>s.id===id)).filter((s):s is Treatment=>Boolean(s));const knownTotal=chosen.reduce((sum,s)=>sum+(s.priceNgn??0),0);return {chosen,knownTotal,isComplete:chosen.length>0&&chosen.every(s=>s.priceNgn!==null)}}
