export const short = {
  en_US:
    'Buy BLAKE2b hashrate on MiningRigRentals, renting machines by hand, and audit it against your DATUM gateway',
  es_ES:
    'Compra hashrate BLAKE2b en MiningRigRentals, alquilando máquinas a mano, y audítalo contra tu gateway DATUM',
}

export const long = {
  en_US:
    "A dashboard to buy BLAKE2b hashrate on MiningRigRentals by renting machines by hand (a button and a confirmation, no bot) and to check each rental's delivered hashrate against your own DATUM gateway. After signing in it asks for an MRR API key with Withdraw No/Read (a key that can withdraw is refused), Rent Yes (or Read to only look) and Rigs No. The key is checked with MRR, kept only on this server, and can be unlinked or replaced at any time. It also orders PyBLØCK hashrate packages by hand (you pay the invoice from your own wallet) and audits them the same way. Built on MarcanoFilms' mrr-blake2b-bot; the audit, manual renting and packaging are by Kilombino.",
  es_ES:
    'Un dashboard para comprar hashrate BLAKE2b en MiningRigRentals alquilando máquinas a mano (un botón y una confirmación, sin bot) y comprobar el hashrate que entrega cada alquiler contra tu propio gateway DATUM. Al entrar te pide una clave API de MRR con Withdraw No/Read (una clave que puede retirar se rechaza), Rent Yes (o Read para solo mirar) y Rigs No. La clave se comprueba con MRR, se guarda solo en este servidor y puedes desvincularla o cambiarla cuando quieras. También pide paquetes de hashrate de PyBLØCK a mano (la factura la pagas tú desde tu wallet) y los audita igual. Basado en mrr-blake2b-bot de MarcanoFilms; la auditoría, el alquiler manual y el empaquetado son de Kilombino.',
}

export const datumDescription = {
  en_US:
    "Optional: when installed, the dashboard finds it, reads its API's admin password and shows what each rental delivers to it",
  es_ES:
    'Opcional: si está instalado, el dashboard lo encuentra, lee la contraseña de administración de su API y muestra lo que le entrega cada alquiler',
}

export const datumBlake2bDescription = datumDescription
