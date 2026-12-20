/* =====================================================================
   AMBRÉ — site settings. Edit this file, save, refresh. No other file needs to change.
   ===================================================================== */
window.AMBRE={
  // Live database. While this is filled in, the menu, prices, contact details and gallery are read from
  // Supabase (edit them in admin.html) and orders / table bookings are saved there.
  // js/config.js below is then only a backup that shows if the database cannot be reached.
  supabase:{
    url:'https://vsuconhicskhundabsqz.supabase.co',
    key:'sb_publishable_Io67yIzXdNhWulsRWXvE-g_XORLea7G'   // public (publishable) key, safe to publish
  },

  brand:'Ambré',
  currency:'EGP',          // shown next to every price, e.g. 'EGP'
  vatPercent:14,           // Egypt VAT. Set to 0 to hide VAT in the order drawer
  largeExtra:15,           // extra price for the Large iced caramel
  altMilkExtra:10,         // extra price for oat / almond milk
  phone:'01064872534',     // shown on the page
  whatsapp:'201064872534', // international format, digits only (Egypt = 20 + number without the first 0)
  email:'ali.ahmed.21101@gmail.com',
  address:['12 Corniche El Nile Street','Minya, Egypt'],   // one string per line
  hours:[['Every day','8:00 – 24:00'],['Friday','14:00 – 24:00']],

  // Photo gallery section. Leave empty to hide it, or list your files:
  // gallery:['assets/images/gallery/1.jpg','assets/images/gallery/2.jpg']
  gallery:[],

  // Menu. 'cat' makes the filter buttons (any name works). 'ico' is the drawing used when there is no photo:
  // i-cup, i-glass, i-pastry, i-drip, i-bean. The first four items (v60, velvet, iced-caramel, croissant)
  // power the big scenes; keep their ids if you want those scenes to show a price.
  // Put a photo in assets/images/menu/ and set img:'assets/images/menu/v60.jpg' to replace the drawing.
  menu:[
 {id:'v60',name:'V60 Pour-over',cat:'Coffee',price:85,ico:'i-drip',tc:'#dfe8dc',img:'',desc:'Ethiopia Guji. Jasmine, peach and a clean finish. Brewed to order.'},
 {id:'velvet',name:'Velvet Latte',cat:'Coffee',price:75,ico:'i-cup',tc:'#efdfc2',img:'',desc:'Double ristretto, silky milk, a hand-poured tulip.'},
 {id:'flat',name:'Flat White',cat:'Coffee',price:70,ico:'i-cup',tc:'#ecd8b6',img:'',desc:'Less milk, more coffee. Thin microfoam, long finish.'},
 {id:'cortado',name:'Cortado',cat:'Coffee',price:65,ico:'i-cup',tc:'#e9d2aa',img:'',desc:'Equal parts espresso and warm milk, nothing more.'},
 {id:'espresso',name:'Espresso',cat:'Coffee',price:45,ico:'i-bean',tc:'#e4cca0',img:'',desc:'Our house blend: dark chocolate, dried fig, toasted almond.'},
 {id:'iced-caramel',name:'Iced Caramel',cat:'Iced',price:95,ico:'i-glass',tc:'#f1c98c',img:'',desc:'House caramel ribbon, double espresso, cold milk over clear ice.'},
 {id:'coldbrew',name:'Cold Brew',cat:'Iced',price:80,ico:'i-glass',tc:'#e6cfa6',img:'',desc:'Steeped for 18 hours. Smooth, low acidity, served over ice.'},
 {id:'spanish',name:'Iced Spanish Latte',cat:'Iced',price:90,ico:'i-glass',tc:'#f0d4a2',img:'',desc:'Sweetened condensed milk, espresso, a pinch of cardamom.'},
 {id:'croissant',name:'Chocolate Croissant',cat:'Bakery',price:70,ico:'i-pastry',tc:'#ead3a5',img:'',desc:'27 butter layers, half dipped in 70% dark chocolate.'},
 {id:'cardamom',name:'Cardamom Knot',cat:'Bakery',price:60,ico:'i-pastry',tc:'#f0dcb4',img:'',desc:'Sweet laminated dough rolled with cardamom and brown sugar.'},
 {id:'date',name:'Date & Walnut Loaf',cat:'Bakery',price:75,ico:'i-pastry',tc:'#e5cc9c',img:'',desc:'Sukkari dates, toasted walnuts, sliced thick and warmed.'}
]
};
