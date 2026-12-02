"""«El marketplace del barrio» — the organic calendar, one source for two outputs:
  python3 -I plan.py            → data.json (read by index.html, the pitch)
  python3 -I plan.py <feeder>   → also <feeder>/campaigns/miyagi-barrio.json (feeder drips it into Buffer)
Copy rules (se-vende README): lead with a tool; 0% commission only as small print; no collectibles; claims only from the
Puesto tier (free · 15 listings · 10 AI photos · 30 chat answers a month · sell / rent by date / made to order ·
card + transfer + cash). No sales posts on Dec 12 (Guadalupe), Dec 24–25, Dec 31 – Jan 1.
"""
import json
import os
import sys

RAW = "https://raw.githubusercontent.com/danybgoode/MiyagiSanchez-Product/main/campaign"
CH = {"facebook": "6b0e4a6b8541f09ecb02a7fa", "instagram": "6b0e4ad38541f09ecb02abcd"}
FB_AT, IG_AT = "12:30", "13:00"   # 19:00 stays free for the llama Reels loaded by hand
TAGS = "#marketplace #siguedisponible #emprendedoresmexicanos #cdmx"


def puesto(card, cid):
    return f"https://miyagisanchez.com/puesto?card={card}&utm_source=facebook&utm_medium=organic&utm_campaign=barrio&utm_content={cid}"


def barrio(cid):
    return f"https://miyagisanchez.com/mx?utm_source=facebook&utm_medium=organic&utm_campaign=barrio&utm_content={cid}"


# art id → (alt text, landing card for the Puesto link)
ART = {
    "b-volvio": ("Barda pintada: Volvió… y ahora en tu cel. El marketplace del barrio. Tómale foto y ponle precio. Gratis, trato directo.", "f-pasele"),
    "l-volvio": ("Lámina de puesto: Volvió el clasificado, en forma de Puesto. Foto, precio, trato directo.", "f-pasele"),
    "b-clasificado": ("Barda pintada: Regresan los anuncios. Se vende: bici casi nueva. Trato directo, informes en mi Puesto. Ya no se paga por palabra.", "f-bici"),
    "l-anuncios": ("Lámina de puesto: Se hacen anuncios al momento, con una sola foto.", "f-pasele"),
    "b-sigue": ("Barda pintada: ¿Sigue disponible? Sí, y tu Puesto contesta solo. Precio, fotos y apartado en un link.", "f-sigue"),
    "l-recien": ("Lámina de puesto: Recién llegado al barrio. Lo que venden tus vecinos.", "f-pasele"),
    "l-rentas": ("Lámina de puesto: Renta de sillas por fecha, y mesas, en un link.", "f-cuarenta"),
    "b-intercambio": ("Barda pintada de noche: Temporada de posadas. El regalo del intercambio que no era para ti. Sin preguntas, sin rencores.", "f-nolopones"),
    "l-pedidos": ("Lámina de puesto: Se toman pedidos, sobre pedido. Tarjeta, transferencia o efectivo.", "f-pasele"),
    "l-super": ("Lámina de puesto: Súper Puesto, gratis. 15 cosas y 10 fotos con IA al mes.", "f-pasele"),
    "b-aguinaldo": ("Barda pintada: Gran venta de aguinaldo. Lo que ya no usas, que alguien más lo estrene. Posadas, del 14 al 24.", "f-tiliches"),
    "b-vecino": ("Barda pintada de noche: Aviso a la colonia. Tu vecino lo anda buscando: eso que tienes en la azotea.", "f-tiliches"),
    "b-porsiacaso": ("Barda pintada de noche: Feria anual del clóset. Se presenta la ropa de «por si acaso» (el acaso nunca llegó).", "f-nolopones"),
    "l-joven": ("Lámina de puesto: ¿Qué va a vender, joven? Pásele. Tómele foto y póngale precio.", "f-pasele"),
    "b-fierro": ("Barda pintada: Se compran colchones, tambores, refrigeradores… Mejor véndalo usted, y póngale usted el precio.", "f-tiliches"),
    "l-tiliches": ("Lámina de puesto: Gran remate del cuarto de tiliches, todo con una foto.", "f-tiliches"),
    "b-caminadora": ("Barda pintada: Gran baile de despedida de la caminadora, tres años de perchero. Se presenta en tu Puesto, entrada libre.", "f-caminadora"),
}
CART = {  # final-list cartulinas already in campaign/se-vende/creatives (approved copy)
    "f-pesas": ("Cartulina: Pesas casi nuevas.", "f-pesas"),
    "f-bici": ("Cartulina: Bici casi nueva.", "f-bici"),
}

# (post id, date, art, strict, body, kind) — kind "barrio" links to /mx (see what neighbours sell), else /puesto
POSTS = [
    ("BR-01", "2026-12-07", "b-volvio", False,
     "Volvió el marketplace del barrio. Y ahora cabe en tu cel.\n\nTómale foto a lo que ya no usas, el anuncio se escribe solo y tú pones el precio. Tratas directo con quien te compra, como siempre se ha hecho en la colonia.", "puesto"),
    ("BR-02", "2026-12-08", "l-volvio", False,
     "¿Te acuerdas de cuando los anuncios se pagaban por palabra y se buscaban en el periódico?\n\nVolvió el clasificado… y en forma de Puesto: una foto, tu precio y trato directo. El anuncio se escribe solo y tu Puesto queda en un link para compartir.", "puesto"),
    ("BR-03", "2026-12-09", "b-sigue", False,
     "¿Sigue disponible?\n¿Sigue disponible?\n¿Sigue disponible?\n\nTu Puesto contesta lo que ya está en tu anuncio: si sigue disponible, cuánto cuesta y cómo se aparta. Incluye 30 respuestas al mes, aunque te escriban de madrugada.", "puesto"),
    ("BR-04", "2026-12-10", "l-anuncios", False,
     "Se hacen anuncios al momento.\n\nLe tomas foto a lo que vendes y sale el anuncio con título y descripción. Lo revisas, le pones precio y listo.", "puesto"),
    ("BR-05", "2026-12-11", "b-clasificado", False,
     "Se vende: bici casi nueva. Trato directo. Informes en mi Puesto.\n\nAsí se anunciaba todo, y así sigue funcionando. Nada más que ahora no pagas por palabra: tómale foto, el anuncio se escribe solo y lo compartes con un link.", "puesto"),
    ("BR-06", "2026-12-13", "l-recien", False,
     "Recién llegado al barrio: ya hay más de 100 cosas publicadas en Miyagi Sánchez, de ropa y arte a servicios y cosas para la casa.\n\nDate una vuelta por lo que venden tus vecinos. Y si tienes algo que ya no usas, ponle precio tú también.", "barrio"),
    ("BR-07", "2026-12-14", "l-rentas", False,
     "¿Rentas sillas y mesas? En diciembre todos te escriben al mismo tiempo.\n\nEn tu Puesto rentas por fecha: tus fechas y tus precios en un solo link, para que nadie te pregunte lo mismo veinte veces.", "puesto"),
    ("BR-08", "2026-12-15", "b-intercambio", False,
     "La taza, la bufanda, el tercer termo del año. A alguien le va a encantar.\n\nTómale foto, el anuncio se escribe solo y que lo estrene alguien más. Sin preguntas, sin rencores.", "puesto"),
    ("BR-09", "2026-12-16", "l-pedidos", False,
     "Pasteles, piñatas, playeras, arreglos: si trabajas sobre pedido, tu Puesto toma el pedido.\n\nPublicas lo que haces, te piden la fecha y te pagan con tarjeta, transferencia o efectivo.", "puesto"),
    ("BR-10", "2026-12-17", "l-super", False,
     "Lo que incluye tu Puesto, sin letras chiquitas:\n\n· Hasta 15 cosas publicadas\n· 10 fotos con IA al mes\n· 30 respuestas automáticas al mes\n· Vender, rentar por fecha o tomar pedidos\n· Cobrar con tarjeta, transferencia o efectivo\n\nGratis, y sin comisión.", "puesto"),
    ("BR-11", "2026-12-18", "b-aguinaldo", True,
     "Ya viene el aguinaldo y en las posadas todos andan buscando algo.\n\nEso que ya no usas puede ser justo lo que alguien quiere estrenar. Tómale foto, ponle precio y comparte el link en el grupo de la familia.", "puesto"),
    ("BR-12", "2026-12-19", "b-vecino", False,
     "Aviso a la colonia: eso que tienes en la azotea, alguien de tu barrio lo anda buscando.\n\nPublícalo en tu Puesto con una foto y comparte el link en el grupo de la colonia. Trato directo, entre vecinos.", "puesto"),
    ("BR-13", "2026-12-20", "l-recien", False,
     "Lo nuevo de la semana en el barrio: ropa, arte, cosas para la casa y servicios de gente de aquí.\n\nDate una vuelta. Y si te sobra algo, súbelo tú también.", "barrio"),
    ("BR-14", "2026-12-21", "b-porsiacaso", False,
     "Esa ropa que guardas por si acaso lleva años esperando.\n\nTómale foto, el anuncio se escribe solo y que la estrene alguien más.", "puesto"),
    ("BR-15", "2026-12-22", "l-joven", False,
     "¿Qué va a vender, joven? Pásele.\n\nTómele foto a lo que ya no usa, póngale precio y el anuncio se escribe solo. Abrir su Puesto no cuesta.", "puesto"),
    ("BR-16", "2026-12-23", "b-fierro", False,
     "Al del fierro viejo le das el refri por lo que él diga.\n\nEn tu Puesto le tomas foto, el anuncio se escribe solo y el precio lo pones tú. La entrega la acuerdas con quien te compre.", "puesto"),
    ("BR-17", "2026-12-26", "l-tiliches", False,
     "Ese cuarto donde va todo lo que «luego vemos». Y después de Navidad, un poquito más lleno.\n\nTómale foto a cada cosa, el anuncio se escribe solo y que se vaya vaciando.", "puesto"),
    ("BR-18", "2026-12-27", "b-intercambio", False,
     "Ya pasó el intercambio. Si el regalo no era para ti, a alguien más le va a encantar.\n\nTómale foto y ponle precio. Sin preguntas, sin rencores.", "puesto"),
    ("BR-19", "2026-12-28", "b-volvio", False,
     "Si ya vendías en el grupo de la colonia, en el tianguis o en el periódico, esto te va a sonar: una foto, tu precio, trato directo.\n\nVolvió el marketplace del barrio, y ahora tienes tu propio Puesto con link.", "puesto"),
    ("BR-20", "2026-12-29", "l-recien", False,
     "Esta semana también llegaron cosas nuevas al barrio. Mira lo que venden tus vecinos y pon tu Puesto junto al suyo.", "barrio"),
    ("BR-21", "2026-12-30", "l-super", False,
     "Gratis de verdad: 15 cosas publicadas, 10 fotos con IA y 30 respuestas automáticas al mes.\n\nVende, renta por fecha o toma pedidos desde un solo link.", "puesto"),
    ("BR-22", "2027-01-02", "b-caminadora", False,
     "Tres años de perchero merecen una despedida digna.\n\nSi este año no la vas a usar, que se la lleve alguien que sí va a correr. Tómale foto y el anuncio se escribe solo.", "puesto"),
    ("BR-23", "2027-01-03", "l-tiliches", False,
     "Año nuevo, cuarto nuevo. Gran remate del cuarto de tiliches: una foto por cosa y tu precio.", "puesto"),
    ("BR-24", "2027-01-04", "f-pesas", False,
     "Pesas, barras, discos, bancos. Pesan demasiado para tenerlas de adorno.\n\nTómales foto, publica y quedan a la venta hoy.", "puesto"),
    ("BR-25", "2027-01-05", "f-bici", False,
     "La compraste con todas las ganas y lleva dos años colgada en el patio.\n\nTómale foto, el anuncio se escribe solo y que la estrene alguien con más ganas.", "puesto"),
]


def image(art):
    if art in CART:
        return {"url": f"{RAW}/se-vende/creatives/{art}-4x5.jpg", "alt": CART[art][0]}
    return {"url": f"{RAW}/barrio/art/{art}.jpg", "alt": ART[art][0]}


def build():
    posts = []
    for pid, day, art, strict, body, kind in POSTS:
        card = (CART.get(art) or ART[art])[1]
        cid = pid.lower()
        ig_cta = "Date una vuelta: link en el perfil." if kind == "barrio" else "Abre tu Puesto gratis: link en el perfil."
        fb_cta = f"Date una vuelta: {barrio(cid)}" if kind == "barrio" else f"Abre tu Puesto gratis: {puesto(card, cid)}"
        posts.append({
            "id": pid, "at": f"{day} {FB_AT}", "strict": strict, "_art": art, "images": [image(art)],
            "channels": {"facebook": {"text": f"{body}\n\n{fb_cta}"},
                         "instagram": {"text": f"{body}\n\n{ig_cta}\n\n{TAGS}", "at": f"{day} {IG_AT}"}}})
    return {"account": "miyagi", "timezone": "America/Mexico_City", "late_grace_hours": 6, "min_gap_hours": 2,
            "_source": "miyagisanchez-product/campaign/barrio (plan.py, index.html)", "channels": CH, "posts": posts}


if __name__ == "__main__":
    here = os.path.dirname(os.path.abspath(__file__))
    doc = build()
    with open(os.path.join(here, "data.json"), "w", encoding="utf-8") as f:
        json.dump(doc, f, ensure_ascii=False, indent=1)
    if len(sys.argv) > 1:
        with open(os.path.join(sys.argv[1], "campaigns", "miyagi-barrio.json"), "w", encoding="utf-8") as f:
            f.write(json.dumps(doc, ensure_ascii=False, indent=2) + "\n")
    print(f"{len(doc['posts'])} posts · {2 * len(doc['posts'])} channel posts")
