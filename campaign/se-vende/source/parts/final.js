
/* ---------- LISTA FINAL (Daniel's 30 Nov feedback, organised) ---------- */
Object.assign(TOOLS,{
 inbox:{name:'Todos tus chats en un solo lugar',st:'exists',take:'The buyer inbox (<code>/messages</code>), one thread per buyer. Puesto sellers need it in their menu from day one.'},
 puntos:{name:'Puntos de entrega',st:'partial',take:'Shops already save pickup spots (<code>PickupSpotManager</code>). Open it to the Puesto and show the spots on each listing and in the chat.'},
 catalogo:{name:'Catálogo siempre actualizado',st:'partial',take:'The Puesto page is the catalogue: every live listing with its price, updated when the seller edits. Comes with the Puesto page.'}
});
const SITE='miyagisanchez.com';
const FINAL_GROUPS=[
 {key:'lugar',title:'Todo desde un solo lugar',note:'Rentals in December, and every seller whose WhatsApp is out of control. «Desde un solo lugar» is the line that ties these together.'},
 {key:'precio',title:'Precio y ofertas',note:'Price, haggling and trust: the things that end up in the inbox today.'},
 {key:'foto',title:'Una foto y listo',note:'The things people sell. The bracket does the joke; the unit says how easy it is.'}
];
const FINAL=[
/* Todo desde un solo lugar */
{id:'f-cuarenta',g:'lugar',line:'Rentas',color:'amarillo',mount:'palito',photo:'fiel',pos:'30% 80%',rot:2,sticker:true,
 t1:'Cuarenta sillas, veinte clientes',t2:'(y todo se maneja desde un solo lugar)',big:'1',unit:'lugar para todo',tool:'rentas',
 alts:['Sillas y mesas para la posada / cuarenta sillas, veinte clientes','Cuarenta sillas, veinte clientes / lo manejas todo desde un solo lugar'],
 primary:'Rentas sillas y mesas y en diciembre todos te escriben al mismo tiempo. En tu Puesto tienes las rentas, las fechas apartadas, los pagos y los mensajes en un mismo lugar.',
 headline:'Tus rentas de posada, en un solo lugar',aud:'Broad 25–55, CDMX + Edomex; admins of rental pages. Runs 1–22 Dec'},
{id:'f-urge',g:'lugar',line:'Rentas',color:'rosa',mount:'pinza',photo:'sandia',pos:'60% 70%',rot:-1.4,
 t1:'Sillas y mesas para la posada',t2:'¿A todos les urge?',big:'1',unit:'lugar para atenderlos a todos',tool:'inbox',
 alts:['Brincolines para la posada / ¿a todos les urge?','Mesas, sillas, brincolines / ¿a todos les urge? / atiéndelos desde un solo lugar'],
 primary:'Brincolines, mesas, sillas: en temporada de posadas a todos les urge. Contesta, aparta fechas y cobra desde tu Puesto, sin perder a nadie entre chats.',
 headline:'Atiende a todos desde un solo lugar',aud:'One-person rental businesses, 25–55. Runs 1–22 Dec'},
{id:'f-whatsapp',g:'lugar',line:'Tu Puesto',color:'blanco',mount:'cinta',photo:'suegra',pos:'40% 60%',rot:1.2,
 t1:'¿Tu WhatsApp se ve así?',
 list:[['Sra. Lupita','¿para el 24?','4'],['Posada oficina','URGE','7'],['Primo Toño','¿cuánto las 40?','2'],['+52 55…','¿sigue disponible?','1'],['Vecina','¿me apartas?','3']],
 t2:'Ordénalo todo desde un solo lugar',tool:'inbox',
 primary:'Si tu WhatsApp está lleno de «¿para el 24?», «¿cuánto las 40?» y «¿sigue disponible?», tu Puesto lo ordena: un chat por cliente, respuestas automáticas para lo de siempre y los apartados en un mismo lugar.',
 headline:'Ordena tus ventas en un solo lugar',aud:'Broad 25–55; people who sell through WhatsApp',
 why:'The card shows the problem instead of describing it: five unanswered chats, every one urgent, all with red badges.'},
{id:'f-inbox',g:'lugar',line:'Hecho a mano',color:'naranja',mount:'palito',photo:'fiel',pos:'50% 85%',rot:-2,
 t1:'¿Precio por inbox?',t2:'Depende. Y ahora se lo contestas a todos desde un solo lugar.',big:'desde',unit:'$___',tool:'desde',
 primary:'«Precio por inbox» quiere decir que depende. En tu Puesto pones «desde» una vez y todos lo ven; las dudas que quedan te llegan juntas, en un solo lugar.',
 headline:'Pon tu precio desde una vez',aud:'Makers and rentals 25–55'},
{id:'f-catalogo',g:'lugar',line:'Tu Puesto',color:'verde',mount:'pinza',photo:'sandia',pos:'20% 50%',rot:1.6,
 t1:'¿Me pasas tu catálogo?',t2:'Compártelo siempre actualizado',big:'1',unit:'link',tool:'catalogo',
 primary:'Cada vez que te piden el catálogo mandas fotos sueltas. Con tu Puesto mandas un link con todo lo que vendes o rentas, con su precio y al día: cuando cambias algo, el link ya lo trae.',
 headline:'Tu catálogo en un link',aud:'Small vendors 25–55'},
{id:'f-reloj',g:'lugar',line:'Tu Puesto',color:'amarillo',mount:'cinta',photo:'suegra',pos:'70% 60%',rot:-1.2,
 t1:'¿Nos vemos abajo del reloj?',t2:'Define tus puntos de entrega en un solo lugar',big:'1',unit:'lista, todos tus puntos',tool:'puntos',
 primary:'«¿Nos vemos abajo del reloj?» «¿Cuál reloj?» Guarda tus puntos de entrega una vez en tu Puesto y quien te compra escoge el que le queda. Se acabó explicar el lugar en cada chat.',
 headline:'Tus puntos de entrega, guardados',aud:'Broad 25–55, CDMX; people who sell on Marketplace'},
{id:'f-sigue',g:'lugar',line:'Tu Puesto',approved:true,color:'verde',mount:'palito',photo:'suegra',pos:'45% 80%',rot:-2,sticker:true,
 t1:'¿Sigue disponible?',t2:'(ya no tienes que contestar eso)',big:'1',unit:'chat que contesta por ti',tool:'chat',
 primary:'Tu Puesto tiene un chat que contesta lo que ya está en tu anuncio: si sigue disponible, cuánto cuesta, dónde se entrega. A ti solo te llegan los que ya quieren comprar.',
 headline:'Tu Puesto contesta por ti',aud:'Broad 25–55, people who sell on Marketplace'},
{id:'f-link',g:'lugar',line:'Tu Puesto',color:'naranja',mount:'pinza',photo:'fiel',pos:'60% 60%',rot:2,
 t1:'Un solo link',t2:'y lo compartes en tus 14 grupos de venta',big:'1',unit:'link',tool:'link',
 primary:'Todo lo que vendes, con fotos, precios y formas de pago, en un solo link. Lo publicas una vez y lo compartes en tus grupos, en Marketplace y en tus estados.',
 headline:'Todos tus anuncios en un link',aud:'People in buy-sell groups, 25–55'},
/* Precio y ofertas */
{id:'f-dolar',g:'precio',line:'Tu Puesto',color:'verde',mount:'cinta',photo:'suegra',pos:'20% 80%',rot:-2,
 t1:'Ya no le pongas $1',t2:'pon tu precio de verdad y recibe ofertas',big:'$1',unit:'nunca más',tool:'ofertas',
 alts:['Ya no pongas «precio por inbox» / pon tu precio de verdad y recibe ofertas'],
 primary:'En Marketplace medio mundo pone $1 para que le pregunten. En tu Puesto pones el precio real, o «desde» si depende, y quien quiere pagar menos te manda una oferta.',
 headline:'Precio real, ofertas reales',aud:'People who sell on Marketplace, 25–55'},
{id:'f-menos',g:'precio',line:'Tu Puesto',color:'blanco',mount:'palito',photo:'fiel',pos:'20% 40%',rot:1.4,
 t1:'¿Cuánto es lo menos?',t2:'(que te lo digan con una oferta)',big:'Ofertas',unit:'en un solo lugar',tool:'ofertas',
 primary:'En tu Puesto te mandan ofertas, no «¿cuánto es lo menos?». Las aceptas, las rechazas o mandas contraoferta, todo en el mismo lugar.',
 headline:'Recibe ofertas, no regateos',aud:'Broad 25–55, people who sell on Marketplace'},
{id:'f-fia',g:'precio',line:'Tu Puesto',color:'naranja',mount:'pinza',photo:'fiel',pos:'70% 40%',rot:1,
 t1:'Hoy no se fía',t2:'pero sí se aceptan ofertas',big:'Tú',unit:'decides',tool:'ofertas',
 primary:'Quien quiere pagar menos te manda una oferta. Tú decides: aceptas, rechazas o mandas contraoferta, y cuando quedan, cobras con tarjeta, transferencia o efectivo.',
 headline:'Recibe ofertas en tu Puesto',aud:'Broad 25–55'},
/* Una foto y listo */
{id:'f-pasele',g:'foto',line:'Tu Puesto',color:'amarillo',mount:'palito',photo:'sandia',pos:'10% 70%',rot:1.8,sticker:true,
 t1:'Pásele, güerita',t2:'¿qué va a vender hoy?',big:'1',unit:'foto y listo',tool:'foto',
 primary:'Tómale foto a lo que quieres vender y el anuncio se escribe solo: título, descripción y categoría. Tú pones el precio y abres tu Puesto.',
 headline:'Vende con una foto',aud:'Women 25–55'},
{id:'f-pesas',g:'foto',line:'Deportes',color:'rojo',mount:'palito',photo:'suegra',pos:'30% 50%',rot:2,
 t1:'Pesas casi nuevas',t2:'(solo las cargué del coche a la casa)',big:'1',unit:'foto',tool:'foto',
 primary:'Pesas, barras, discos, bancos. Pesan demasiado para tenerlas de adorno. Tómales foto, publica y quedan a la venta hoy.',
 headline:'Vende tus pesas',aud:'Men 22–45, gym interests'},
{id:'f-bici',g:'foto',line:'Deportes',color:'verde',mount:'pinza',photo:'sandia',pos:'10% 60%',rot:1.2,
 t1:'Bici casi nueva',t2:'(de verdad, la usé dos veces)',big:'1',unit:'foto',tool:'foto',
 alts:['Bici fija casi nueva / (de verdad, la usé dos veces)','Escaladora casi nueva / (de verdad, la usé dos veces)','Patines casi nuevos / (de verdad, los usé dos veces)'],
 primary:'La compraste con todas las ganas y lleva dos años colgada en el patio. Tómale foto, el anuncio se escribe solo y que la estrene alguien con más ganas.',
 headline:'Vende tu bici con una foto',aud:'Broad 25–50, cycling interests'},
{id:'f-caminadora',g:'foto',line:'Deportes',color:'amarillo',mount:'cinta',photo:'fiel',pos:'70% 80%',rot:-2,
 t1:'Caminadora casi nueva',t2:'(de verdad, la usé dos veces)',big:'1',unit:'foto',tool:'foto',
 primary:'Ocupa medio cuarto y la usaste dos veces. Tómale foto, el anuncio se escribe solo y que alguien más le dé el uso para el que la compraste.',
 headline:'Vende tu caminadora',aud:'Broad 25–55, sports interests. Strongest 26 Dec – 31 Jan'},
{id:'f-nolopones',g:'foto',line:'Clóset',color:'rosa',mount:'palito',photo:'suegra',pos:'50% 50%',rot:-1.6,
 t1:'¿No te lo pones?',t2:'Que se lo ponga alguien más',big:'1',unit:'foto',tool:'foto',
 primary:'La chamarra que nunca combinó, los tenis que sacan ampolla, el vestido para aquella boda. Tómale foto a cada uno y el anuncio se escribe solo.',
 headline:'Vende tu ropa con una foto',aud:'Women 20–45, fashion and second-hand'},
{id:'f-tiliches',g:'foto',line:'Casa y mudanza',color:'naranja',mount:'cinta',photo:'fiel',pos:'30% 90%',rot:-1.6,
 t1:'Saca los tiliches',big:'1',unit:'foto por cada uno',tool:'foto',
 primary:'El cuarto de los tiliches, la azotea, el clóset de las cosas que «a lo mejor sirven». Tómale foto a cada cosa y el anuncio se escribe solo.',
 headline:'Vende lo que tienes arrumbado',aud:'Broad 25–60'},
{id:'f-triques',g:'foto',line:'Casa y mudanza',color:'blanco',mount:'palito',photo:'sandia',pos:'60% 60%',rot:1.8,
 t1:'Saca los triques',big:'1',unit:'foto por cada uno',tool:'foto',
 primary:'Los triques del cuarto de servicio, del garage y de debajo de la cama. Tómale foto a cada uno, el anuncio se escribe solo y lo que aquí estorba, en otra casa sirve.',
 headline:'Vende tus triques con una foto',aud:'Broad 25–60'}
];
FINAL.forEach(a=>{a.foot=SITE;a.style='cartulina';a.isNew=true;a.why=a.why||''});

function finalCard(a){
  const el=card(a);
  el.classList.add('final');
  if(a.approved)el.querySelector('.adtop').insertAdjacentHTML('afterbegin','<span class="tag ok">Approved</span>');
  if(!a.why)el.querySelector('.why')?.remove();
  return el;
}
const fwrap=document.getElementById('final-groups');
FINAL_GROUPS.forEach(g=>{
  const items=FINAL.filter(a=>a.g===g.key);
  const sec=document.createElement('div');sec.className='fgroup';
  sec.innerHTML=`<div class="fhead"><h3>${esc(g.title)} <span>${items.length}</span></h3><p class="muted">${esc(g.note)}</p></div><div class="grid"></div>`;
  items.forEach(a=>sec.querySelector('.grid').appendChild(finalCard(a)));
  fwrap.appendChild(sec);
});
document.getElementById('finalCount').textContent=FINAL.length;
const fById=Object.fromEntries(FINAL.map(a=>[a.id,a]));
document.getElementById('heroRow').innerHTML=['f-sigue','f-whatsapp','f-cuarenta'].map(id=>{const a=fById[id];return `<figure>${cartulina(a)}<figcaption>${esc(a.line)} · ${esc(TOOLS[a.tool].name)}</figcaption></figure>`}).join('');
