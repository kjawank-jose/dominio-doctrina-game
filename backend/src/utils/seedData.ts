import { getRepository } from "typeorm";
import { Scripture } from "../models/Scripture";

export const scriptureData = [
    
 // ========== ANTIGUO TESTAMENTO (25) ==========
    {
        book: "AT",
        reference: "Moisés 1:39",
        key_phrase: "Esta es mi obra y mi gloria",
        full_text: "Porque, he aquí, esta es mi obra y mi gloria: Llevar a cabo la inmortalidad y la vida eterna del hombre."
    },
    {
        book: "AT",
        reference: "Moisés 7:18",
        key_phrase: "El Señor llamó Sion a su pueblo",
        full_text: "Y el Señor llamó Sion a su pueblo, porque eran uno en corazón y voluntad, y vivían en rectitud; y no había pobres entre ellos."
    },
    {
        book: "AT",
        reference: "Abraham 3:22–23",
        key_phrase: "Fuimos organizados antes que existiera el mundo",
        full_text: "Ahora bien, el Señor me había mostrado a mí, Abraham, las inteligencias que fueron organizadas antes que existiera el mundo; y entre todas estas había muchas de las nobles y grandes..."
    },
    {
        book: "AT",
        reference: "Génesis 1:26–27",
        key_phrase: "Creó Dios al hombre a su imagen",
        full_text: "Entonces dijo Dios: Hagamos al hombre a nuestra imagen, conforme a nuestra semejanza... Y creó Dios al hombre a su imagen, a imagen de Dios lo creó; varón y hembra los creó."
    },
    {
        book: "AT",
        reference: "Génesis 2:24",
        key_phrase: "Se allegará a su mujer, y serán una sola carne",
        full_text: "Por tanto, dejará el hombre a su padre y a su madre, y se allegará a su mujer, y serán una sola carne."
    },
    {
        book: "AT",
        reference: "Génesis 39:9",
        key_phrase: "¿Cómo haría yo este gran mal y pecaría contra Dios?",
        full_text: "No hay otro mayor que yo en esta casa, y ninguna cosa me ha reservado sino a ti, por cuanto tú eres su mujer; ¿cómo, pues, haría yo este gran mal, y pecaría contra Dios?"
    },
    {
        book: "AT",
        reference: "Éxodo 19:5–6",
        key_phrase: "Vosotros me seréis un reino de sacerdotes",
        full_text: "Ahora, pues, si diereis oído a mi voz, y guardareis mi convenio, vosotros seréis mi especial tesoro sobre todos los pueblos... Y vosotros me seréis un reino de sacerdotes, y gente santa."
    },
    {
        book: "AT",
        reference: "Éxodo 20:3–17",
        key_phrase: "Los Diez Mandamientos",
        full_text: "No tendrás dioses ajenos delante de mí... No harás imagen... No tomarás el nombre de Jehová tu Dios en vano... Acuérdate del día de reposo..."
    },
    {
        book: "AT",
        reference: "Josué 24:15",
        key_phrase: "Escogeos hoy a quién sirváis",
        full_text: "Y si mal os parece servir a Jehová, escogeos hoy a quién sirváis; si a los dioses a quienes sirvieron vuestros padres... pero yo y mi casa serviremos a Jehová."
    },
    {
        book: "AT",
        reference: "1 Samuel 16:7",
        key_phrase: "Jehová mira el corazón",
        full_text: "Y Jehová respondió a Samuel: No mires a su parecer, ni a lo grande de su estatura... porque Jehová no mira lo que mira el hombre; pues el hombre mira lo que está delante de sus ojos, pero Jehová mira el corazón."
    },
    {
        book: "AT",
        reference: "Salmos 24:3–4",
        key_phrase: "¿Quién subirá al monte de Jehová?",
        full_text: "¿Quién subirá al monte de Jehová? ¿Y quién estará en su lugar santo? El limpio de manos y puro de corazón; el que no ha elevado su alma a cosas vanas, ni jurado con engaño."
    },
    {
        book: "AT",
        reference: "Salmos 119:105",
        key_phrase: "Lámpara es a mis pies tu palabra",
        full_text: "Lámpara es a mis pies tu palabra, y lumbrera a mi camino."
    },
    {
        book: "AT",
        reference: "Salmos 127:3",
        key_phrase: "Herencia de Jehová son los hijos",
        full_text: "He aquí, herencia de Jehová son los hijos; cosa de estima el fruto del vientre."
    },
    {
        book: "AT",
        reference: "Proverbios 3:5–6",
        key_phrase: "Confía en Jehová con todo tu corazón",
        full_text: "Fíate de Jehová con todo tu corazón, y no te apoyes en tu propia prudencia. Reconócelo en todos tus caminos, y él enderezará tus veredas."
    },
    {
        book: "AT",
        reference: "Isaías 1:18",
        key_phrase: "Aunque vuestros pecados sean como la grana",
        full_text: "Venid luego, dice Jehová, y estemos a cuenta: si vuestros pecados fueren como la grana, como la nieve serán emblanquecidos; si fueren rojos como el carmesí, vendrán a ser como blanca lana."
    },
    {
        book: "AT",
        reference: "Isaías 5:20",
        key_phrase: "Ay de los que a lo malo llaman bueno",
        full_text: "¡Ay de los que a lo malo llaman bueno, y a lo bueno malo; que hacen de la luz tinieblas, y de las tinieblas luz; que ponen lo amargo por dulce, y lo dulce por amargo!"
    },
    {
        book: "AT",
        reference: "Isaías 29:13–14",
        key_phrase: "Una obra maravillosa y un prodigio",
        full_text: "Dice, pues, el Señor: Porque este pueblo se acerca a mí con su boca... por tanto, he aquí que nuevamente excitaré yo la admiración de este pueblo con una obra admirable y espantosa..."
    },
    {
        book: "AT",
        reference: "Isaías 53:3–5",
        key_phrase: "Ciertamente llevó él nuestras enfermedades",
        full_text: "Despreciado y desechado entre los hombres, varón de dolores, experimentado en quebranto... Ciertamente llevó él nuestras enfermedades, y sufrió nuestros dolores..."
    },
    {
        book: "AT",
        reference: "Isaías 58:6–7",
        key_phrase: "¿No es más bien el ayuno que yo escogí?",
        full_text: "¿No es más bien el ayuno que yo escogí, desatar las ligaduras de impiedad... ¿No es que partas tu pan con el hambriento, y a los pobres errantes albergues en casa?"
    },
    {
        book: "AT",
        reference: "Isaías 58:13–14",
        key_phrase: "Llamarás delicia al día de reposo",
        full_text: "Si retrajeres del día de reposo tu pie, de hacer tu voluntad en mi día santo, y lo llamares delicia... entonces te deleitarás en Jehová..."
    },
    {
        book: "AT",
        reference: "Jeremías 1:4–5",
        key_phrase: "Antes que te formase en el vientre te conocí",
        full_text: "Vino, pues, palabra de Jehová a mí, diciendo: Antes que te formase en el vientre te conocí, y antes que nacieses te santifiqué, te ordené profeta a las naciones."
    },
    {
        book: "AT",
        reference: "Ezequiel 37:15–17",
        key_phrase: "Serán uno en tu mano",
        full_text: "Vino a mí palabra de Jehová, diciendo: Hijo de hombre, toma ahora un palo, y escribe en él... júntalos el uno con el otro, para que sean uno solo, y serán uno en tu mano."
    },
    {
        book: "AT",
        reference: "Amós 3:7",
        key_phrase: "No hará nada Jehová el Señor, sin que revele su secreto",
        full_text: "Porque no hará nada Jehová el Señor, sin que revele su secreto a sus siervos los profetas."
    },
    {
        book: "AT",
        reference: "Malaquías 3:8–10",
        key_phrase: "¿Robará el hombre a Dios?",
        full_text: "¿Robará el hombre a Dios? Pues vosotros me habéis robado. Y dijisteis: ¿En qué te hemos robado? En vuestros diezmos y ofrendas... Traed todos los diezmos al alfolí..."
    },
    {
        book: "AT",
        reference: "Malaquías 4:5–6",
        key_phrase: "He aquí, yo os envío el profeta Elías",
        full_text: "He aquí, yo os envío el profeta Elías, antes que venga el día de Jehová, grande y terrible. Él hará volver el corazón de los padres hacia los hijos, y el corazón de los hijos hacia los padres..."
    },

    // ========== NUEVO TESTAMENTO (25) ==========
    {
        book: "NT",
        reference: "Mateo 5:14–16",
        key_phrase: "Vosotros sois la luz del mundo",
        full_text: "Vosotros sois la luz del mundo; una ciudad asentada sobre un monte no se puede esconder... Así alumbre vuestra luz delante de los hombres, para que vean vuestras buenas obras, y glorifiquen a vuestro Padre que está en los cielos."
    },
    {
        book: "NT",
        reference: "Mateo 11:28–30",
        key_phrase: "Venid a mí todos los que estáis trabajados y cargados",
        full_text: "Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar. Llevad mi yugo sobre vosotros, y aprended de mí... porque mi yugo es fácil, y ligera mi carga."
    },
    {
        book: "NT",
        reference: "Mateo 16:15–19",
        key_phrase: "A ti te daré las llaves del reino",
        full_text: "Él les dijo: Y vosotros, ¿quién decís que soy yo? Respondiendo Simón Pedro, dijo: Tú eres el Cristo, el Hijo del Dios viviente... Y a ti te daré las llaves del reino de los cielos..."
    },
    {
        book: "NT",
        reference: "Mateo 22:36–39",
        key_phrase: "Amarás al Señor tu Dios",
        full_text: "Maestro, ¿cuál es el gran mandamiento en la ley? Jesús le dijo: Amarás al Señor tu Dios con todo tu corazón, y con toda tu alma, y con toda tu mente... Y el segundo es semejante: Amarás a tu prójimo como a ti mismo."
    },
    {
        book: "NT",
        reference: "Mateo 28:19–20",
        key_phrase: "Id, y haced discípulos a todas las naciones",
        full_text: "Por tanto, id, y haced discípulos a todas las naciones, bautizándolos en el nombre del Padre, y del Hijo, y del Espíritu Santo; enseñándoles que guarden todas las cosas que os he mandado..."
    },
    {
        book: "NT",
        reference: "Lucas 24:36–39",
        key_phrase: "Un espíritu no tiene carne ni huesos",
        full_text: "Mientras ellos aún hablaban de estas cosas, Jesús se puso en medio de ellos... Mirad mis manos y mis pies, que yo mismo soy; palpad, y ved; porque un espíritu no tiene carne ni huesos, como veis que yo tengo."
    },
    {
        book: "NT",
        reference: "Juan 3:5",
        key_phrase: "El que no naciere de agua y del Espíritu",
        full_text: "Respondió Jesús: De cierto, de cierto te digo, que el que no naciere de agua y del Espíritu, no puede entrar en el reino de Dios."
    },
    {
        book: "NT",
        reference: "Juan 14:6",
        key_phrase: "Yo soy el camino, y la verdad, y la vida",
        full_text: "Jesús le dijo: Yo soy el camino, y la verdad, y la vida; nadie viene al Padre, sino por mí."
    },
    {
        book: "NT",
        reference: "Juan 14:15",
        key_phrase: "Si me amáis, guardad mis mandamientos",
        full_text: "Si me amáis, guardad mis mandamientos."
    },
    {
        book: "NT",
        reference: "Juan 17:3",
        key_phrase: "Esta es la vida eterna",
        full_text: "Y esta es la vida eterna: que te conozcan a ti, el único Dios verdadero, y a Jesucristo, a quien has enviado."
    },
    {
        book: "NT",
        reference: "Hechos 2:36–38",
        key_phrase: "Arrepentíos, y bautícese cada uno",
        full_text: "Sepa, pues, ciertísimamente toda la casa de Israel, que a este Jesús a quien vosotros crucificasteis, Dios le ha hecho Señor y Cristo... Pedro les dijo: Arrepentíos, y bautícese cada uno de vosotros en el nombre de Jesucristo..."
    },
    {
        book: "NT",
        reference: "Hechos 3:19–21",
        key_phrase: "Arrepentíos y convertíos",
        full_text: "Así que, arrepentíos y convertíos, para que sean borrados vuestros pecados; para que vengan de la presencia del Señor tiempos de refrigerio..."
    },
    {
        book: "NT",
        reference: "1 Corintios 6:19–20",
        key_phrase: "Vuestro cuerpo es templo del Espíritu Santo",
        full_text: "¿O ignoráis que vuestro cuerpo es templo del Espíritu Santo, el cual está en vosotros, el cual tenéis de Dios, y que no sois vuestros? Porque habéis sido comprados por precio; glorificad, pues, a Dios en vuestro cuerpo..."
    },
    {
        book: "NT",
        reference: "1 Corintios 15:20–22",
        key_phrase: "Así como en Adán todos mueren",
        full_text: "Mas ahora Cristo ha resucitado de los muertos; primicias de los que durmieron es hecho. Porque por cuanto la muerte entró por un hombre, también por un hombre la resurrección de los muertos. Porque así como en Adán todos mueren, también en Cristo todos serán vivificados."
    },
    {
        book: "NT",
        reference: "1 Corintios 15:40–42",
        key_phrase: "Hay cuerpos celestiales, y cuerpos terrestres",
        full_text: "Y hay cuerpos celestiales, y cuerpos terrestres; pero una es la gloria de los celestiales, y otra la de los terrestres. Una es la gloria del sol, otra la gloria de la luna, y otra la gloria de las estrellas..."
    },
    {
        book: "NT",
        reference: "Gálatas 5:22–23",
        key_phrase: "El fruto del Espíritu es amor, gozo, paz",
        full_text: "Mas el fruto del Espíritu es amor, gozo, paz, paciencia, benignidad, bondad, fe, mansedumbre, templanza; contra tales cosas no hay ley."
    },
    {
        book: "NT",
        reference: "Efesios 4:11–14",
        key_phrase: "Y él constituyó a unos, apóstoles",
        full_text: "Y él constituyó a unos, apóstoles; a otros, profetas; a otros, evangelistas; a otros, pastores y maestros, a fin de perfeccionar a los santos para la obra del ministerio..."
    },
    {
        book: "NT",
        reference: "Filipenses 4:13",
        key_phrase: "Todo lo puedo en Cristo que me fortalece",
        full_text: "Todo lo puedo en Cristo que me fortalece."
    },
    {
        book: "NT",
        reference: "2 Tesalonicenses 2:1–3",
        key_phrase: "No vendrá sin que antes venga la apostasía",
        full_text: "Pero con respecto a la venida de nuestro Señor Jesucristo, y nuestra reunión con él, os rogamos, hermanos... porque no vendrá sin que antes venga la apostasía, y se manifieste el hombre de pecado..."
    },
    {
        book: "NT",
        reference: "2 Timoteo 3:15–17",
        key_phrase: "Las Sagradas Escrituras te pueden hacer sabio",
        full_text: "Y que desde la niñez has sabido las Sagradas Escrituras, las cuales te pueden hacer sabio para la salvación por la fe que es en Cristo Jesús. Toda la Escritura es inspirada por Dios..."
    },
    {
        book: "NT",
        reference: "Hebreos 12:9",
        key_phrase: "El Padre de los espíritus",
        full_text: "Por otra parte, tuvimos a nuestros padres terrenales que nos disciplinaban, y los venerábamos. ¿Por qué no obedeceremos mucho mejor al Padre de los espíritus, y viviremos?"
    },
    {
        book: "NT",
        reference: "Santiago 1:5–6",
        key_phrase: "Si alguno de vosotros tiene falta de sabiduría",
        full_text: "Y si alguno de vosotros tiene falta de sabiduría, pídala a Dios, el cual da a todos abundantemente y sin reproche, y le será dada. Pero pida con fe, no dudando nada..."
    },
    {
        book: "NT",
        reference: "Santiago 2:17–18",
        key_phrase: "La fe, si no tiene obras, es muerta",
        full_text: "Así también la fe, si no tiene obras, es muerta en sí misma. Pero alguno dirá: Tú tienes fe, y yo tengo obras. Muéstrame tu fe sin tus obras, y yo te mostraré mi fe por mis obras."
    },
    {
        book: "NT",
        reference: "1 Pedro 4:6",
        key_phrase: "Fue predicado el evangelio también a los muertos",
        full_text: "Porque por esto también ha sido predicado el evangelio a los muertos, para que sean juzgados en carne según los hombres, pero vivan en espíritu según Dios."
    },
    {
        book: "NT",
        reference: "Apocalipsis 20:12",
        key_phrase: "Y fueron juzgados los muertos por las cosas escritas",
        full_text: "Y vi a los muertos, grandes y pequeños, de pie ante Dios; y los libros fueron abiertos, y otro libro fue abierto, el cual es el libro de la vida; y fueron juzgados los muertos por las cosas que estaban escritas en los libros, según sus obras."
    },

    // ========== LIBRO DE MORMÓN (25) ==========
    {
        book: "BoM",
        reference: "1 Nefi 3:7",
        key_phrase: "Iré y haré lo que el Señor ha mandado",
        full_text: "Y aconteció que yo, Nefi, dije a mi padre: Iré y haré lo que el Señor ha mandado, porque sé que él nunca da mandamientos a los hijos de los hombres sin prepararles la vía para que cumplan lo que les manda."
    },
    {
        book: "BoM",
        reference: "2 Nefi 2:25",
        key_phrase: "Adán cayó para que los hombres existiesen",
        full_text: "Adán cayó para que los hombres existiesen; y existen los hombres para que tengan gozo."
    },
    {
        book: "BoM",
        reference: "2 Nefi 2:27",
        key_phrase: "Son libres para escoger la libertad y la vida eterna",
        full_text: "Por consiguiente, los hombres son libres según la carne; y les son dadas todas las cosas que para ellos son propias. Y son libres para escoger la libertad y la vida eterna, por medio del gran Mediador de todos los hombres, o escoger la cautividad y la muerte..."
    },
    {
        book: "BoM",
        reference: "2 Nefi 9:28–29",
        key_phrase: "¡Oh, cuán astuto es el plan del maligno!",
        full_text: "¡Oh, cuán astuto es el plan del maligno! ¡Oh, la vanidad, y las debilidades, y las necedades de los hombres! Cuando son instruidos se creen sabios, y no escuchan el consejo de Dios... Mas ser instruido es bueno, si hacen caso de los consejos de Dios."
    },
    {
        book: "BoM",
        reference: "2 Nefi 25:23, 26",
        key_phrase: "Es por la gracia por la que nos salvamos",
        full_text: "Porque nosotros trabajamos diligentemente para escribir, a fin de persuadir a nuestros hijos... a creer en Cristo... porque sabemos que es por la gracia por la que nos salvamos, después de hacer cuanto podamos... Y hablamos de Cristo, nos regocijamos en Cristo..."
    },
    {
        book: "BoM",
        reference: "2 Nefi 28:7–9",
        key_phrase: "Sed buenos cristianos, y yo os libraré",
        full_text: "Sí, y habrá muchos que dirán: Comed, bebed y divertíos, porque mañana moriremos; y nos irá bien. Y también habrá muchos que dirán: Comed, bebed y divertíos; no obstante, temed a Dios; él justificará el cometer un pequeño pecado... Sed buenos cristianos, y yo os libraré en el último día."
    },
    {
        book: "BoM",
        reference: "2 Nefi 31:19–20",
        key_phrase: "Seguid adelante con firmeza en Cristo",
        full_text: "Y ahora bien, amados hermanos míos, después de haber entrado en esta estrecha y angosta senda, quisiera preguntar si ya se hizo todo. He aquí, os digo que no... Por tanto, debéis seguir adelante con firmeza en Cristo, teniendo un fulgor perfecto de esperanza..."
    },
    {
        book: "BoM",
        reference: "2 Nefi 32:3",
        key_phrase: "Deleitaos en las palabras de Cristo",
        full_text: "Deleitaos en las palabras de Cristo; porque he aquí, las palabras de Cristo os dirán todas las cosas que debéis hacer."
    },
    {
        book: "BoM",
        reference: "2 Nefi 32:8–9",
        key_phrase: "Debéis orar siempre",
        full_text: "Deleitaos en las palabras de Cristo... Y ahora bien, amados hermanos míos, me doy cuenta de que habéis meditado en vuestros corazones; y os duele que os hable concerniente a esto... Mas he aquí, os digo que debéis orar siempre..."
    },
    {
        book: "BoM",
        reference: "Mosíah 2:17",
        key_phrase: "Cuando estáis al servicio de vuestros semejantes",
        full_text: "Y he aquí, os digo estas cosas para que aprendáis sabiduría; para que sepáis que cuando os halláis al servicio de vuestros semejantes, solo estáis al servicio de vuestro Dios."
    },
    {
        book: "BoM",
        reference: "Mosíah 3:19",
        key_phrase: "El hombre natural es enemigo de Dios",
        full_text: "Porque el hombre natural es enemigo de Dios, y lo ha sido desde la caída de Adán, y lo será para siempre jamás, a menos que se someta al influjo del Santo Espíritu, y se despoje del hombre natural..."
    },
    {
        book: "BoM",
        reference: "Mosíah 4:30",
        key_phrase: "Mas esto os digo: que si no os cuidáis",
        full_text: "Mas esto os digo: que si no os cuidáis a vosotros mismos, y vuestros pensamientos, y vuestras palabras, y vuestras obras, y que no observéis los mandamientos de Dios... debéis perecer."
    },
    {
        book: "BoM",
        reference: "Alma 7:11–13",
        key_phrase: "Y él saldrá, sufriendo dolores y aflicciones",
        full_text: "Y él saldrá, sufriendo dolores, aflicciones y tentaciones de todas clases; y esto para que se cumpla la palabra que dice: Tomará sobre sí los dolores y las enfermedades de su pueblo... para que sus entrañas sean llenas de misericordia..."
    },
    {
        book: "BoM",
        reference: "Alma 32:21",
        key_phrase: "La fe no es tener un conocimiento perfecto",
        full_text: "Y ahora bien, así como os dije concerniente a la fe: que no es tener un conocimiento perfecto de las cosas; así es también con mis palabras. No podéis saber de su certeza al principio, hasta que lleguen a ser perfectas; mas la fe es esperar en cosas que no se ven, y que son verdaderas."
    },
    {
        book: "BoM",
        reference: "Alma 37:35",
        key_phrase: "Aprende sabiduría en tu juventud",
        full_text: "Oh hijo mío, aprende sabiduría en tu juventud; sí, aprende en tu juventud a guardar los mandamientos de Dios."
    },
    {
        book: "BoM",
        reference: "Alma 39:9",
        key_phrase: "No te dejes llevar más por las concupiscencias",
        full_text: "Ahora bien, hijo mío, quisiera que te arrepintieses y abandonases tus pecados; y no te dejes llevar más por las concupiscencias de tus ojos..."
    },
    {
        book: "BoM",
        reference: "Alma 41:10",
        key_phrase: "La maldad nunca fue felicidad",
        full_text: "No te dejes engañar, hijo mío; porque estas cosas son una abominación a los ojos del Señor; sí, más abominable que todos los pecados, salvo derramar sangre inocente o negar al Espíritu Santo. Y ahora, hijo mío, no pienses más que porque se hable de restauración, serás restituido del pecado a la felicidad. He aquí, te digo que la maldad nunca fue felicidad."
    },
    {
        book: "BoM",
        reference: "Helamán 5:12",
        key_phrase: "Es sobre la roca de nuestro Redentor",
        full_text: "Y ahora bien, hijos míos, recordad, recordad que es sobre la roca de nuestro Redentor, el cual es Cristo, el Hijo de Dios, donde debéis establecer vuestro fundamento..."
    },
    {
        book: "BoM",
        reference: "3 Nefi 12:48",
        key_phrase: "Sed perfectos así como yo",
        full_text: "Por tanto, quisiera que fueseis perfectos, así como yo, o como vuestro Padre que está en los cielos es perfecto."
    },
    {
        book: "BoM",
        reference: "3 Nefi 18:15, 20–21",
        key_phrase: "Orad en vuestras familias ante el Padre",
        full_text: "De cierto, de cierto os digo que debéis velar y orar siempre para que no entréis en tentación... He aquí, de cierto, de cierto os digo que debéis orar en vuestras familias ante el Padre, siempre en mi nombre..."
    },
    {
        book: "BoM",
        reference: "Éter 12:6",
        key_phrase: "No recibís ningún testimonio sino hasta después de la prueba",
        full_text: "Y ahora bien, yo, Moroni, quisiera hablar algo concerniente a estas cosas; quisiera mostrar al mundo que la fe es las cosas que se esperan y no se ven; por tanto, no contendáis porque no veis, porque no recibís ningún testimonio sino hasta después de la prueba de vuestra fe."
    },
    {
        book: "BoM",
        reference: "Éter 12:27",
        key_phrase: "Si los hombres vienen a mí, haré que las cosas débiles sean fuertes",
        full_text: "Y si los hombres vienen a mí, les mostraré su debilidad. Doy a los hombres debilidad para que sean humildes; y basta mi gracia a todos los hombres que se humillan ante mí; porque si se humillan ante mí, y tienen fe en mí, entonces haré que las cosas débiles sean fuertes para ellos."
    },
    {
        book: "BoM",
        reference: "Moroni 7:41",
        key_phrase: "¿Y qué es la fe?",
        full_text: "Y además, hermanos míos, quisiera hablaros concerniente a la esperanza. ¿Cómo podréis alcanzar la fe, salvo que tengáis esperanza? ¿Y qué es lo que habéis de esperar? He aquí, os digo que debéis tener esperanza, por medio de la expiación de Cristo..."
    },
    {
        book: "BoM",
        reference: "Moroni 7:45, 47–48",
        key_phrase: "La caridad es el amor puro de Cristo",
        full_text: "Y la caridad es sufrida y es bondadosa, y no tiene envidia, ni se envanece, ni busca lo suyo, ni se irrita fácilmente, ni piensa el mal... Mas la caridad es el amor puro de Cristo, y permanece para siempre... si no tenéis caridad, de ningún modo podéis ser salvos en el reino de Dios..."
    },
    {
        book: "BoM",
        reference: "Moroni 10:4–5",
        key_phrase: "Preguntad a Dios el Eterno Padre, en el nombre de Cristo",
        full_text: "Y cuando recibáis estas cosas, quisiera exhortaros a que preguntéis a Dios el Eterno Padre, en el nombre de Cristo, si no son verdaderas estas cosas; y si pedís con un corazón sincero, con verdadera intención, teniendo fe en Cristo, él os manifestará la verdad de ellas por el poder del Espíritu Santo."
    },

    // ========== DOCTRINA Y CONVENIOS (25) ==========
    {
        book: "D&C",
        reference: "José Smith—Historia 1:15–20",
        key_phrase: "Vi a dos Personajes, cuyo fulgor y gloria no admiten descripción",
        full_text: "Vi una columna de luz, más brillante que el sol, directamente arriba de mi cabeza... Cuando la luz se posó sobre mí, vi a dos Personajes, cuyo fulgor y gloria no admiten descripción, en pie arriba de mí en el aire. Uno de ellos me habló, llamándome por mi nombre, y dijo, señalando al otro: Éste es mi Hijo Amado. ¡Escúchalo!"
    },
    {
        book: "D&C",
        reference: "Doctrina y Convenios 1:37–38",
        key_phrase: "Sea por mi propia voz o por la voz de mis siervos, es lo mismo",
        full_text: "Escudriñad estos mandamientos, porque son verdaderos y fieles, y las profecías y promesas que contienen se cumplirán todas. Lo que yo, el Señor, he dicho, yo lo he dicho, y no me disculpo; y aunque pasaren los cielos y la tierra, mi palabra no pasará, sino que toda será cumplida, sea por mi propia voz o por la voz de mis siervos, es lo mismo."
    },
    {
        book: "D&C",
        reference: "Doctrina y Convenios 6:36",
        key_phrase: "Mirad hacia mí en todo pensamiento; no dudéis; no temáis",
        full_text: "Mirad hacia mí en todo pensamiento; no dudéis; no temáis."
    },
    {
        book: "D&C",
        reference: "Doctrina y Convenios 8:2–3",
        key_phrase: "Te hablaré en tu mente y en tu corazón",
        full_text: "Sí, he aquí, yo te hablaré en tu mente y en tu corazón por medio del Espíritu Santo que vendrá sobre ti y que morará en tu corazón. Ahora bien, éste es el espíritu de revelación..."
    },
    {
        book: "D&C",
        reference: "Doctrina y Convenios 10:5",
        key_phrase: "Ora siempre para que salgas victorioso",
        full_text: "Ora siempre para que salgas victorioso; sí, para que venzas a Satanás y para que te libres de las manos de los siervos de Satanás que apoyan su obra."
    },
    {
        book: "D&C",
        reference: "Doctrina y Convenios 13:1",
        key_phrase: "A vosotros, mis consiervos, en el nombre del Mesías, os confiero el Sacerdocio de Aarón",
        full_text: "A vosotros, mis consiervos, en el nombre del Mesías, os confiero el Sacerdocio de Aarón, el cual tiene las llaves del ministerio de ángeles, y del evangelio de arrepentimiento, y del bautismo por inmersión para la remisión de pecados..."
    },
    {
        book: "D&C",
        reference: "Doctrina y Convenios 18:10–11",
        key_phrase: "Recordad que el valor de las almas es grande",
        full_text: "Recordad que el valor de las almas es grande a la vista de Dios; porque he aquí, el Señor vuestro Redentor padeció la muerte en la carne; por tanto, él padeció el dolor de todos los hombres, para que todos los hombres se arrepintiesen y viniesen a él."
    },
    {
        book: "D&C",
        reference: "Doctrina y Convenios 18:15–16",
        key_phrase: "¡Cuán grande será vuestro gozo si me trajereis una sola alma!",
        full_text: "Y si acontece que trabajáis todos vuestros días proclamando el arrepentimiento a este pueblo y me traéis aun cuando fuere una sola alma, ¡cuán grande será vuestro gozo con ella en el reino de mi Padre! Y ahora, si vuestro gozo será grande con una sola alma que me hayáis traído al reino de mi Padre, ¡cuán grande no será vuestro gozo si me trajereis muchas almas!"
    },
    {
        book: "D&C",
        reference: "Doctrina y Convenios 19:16–19",
        key_phrase: "Yo, Dios, padecí estas cosas por todos",
        full_text: "Porque he aquí, yo, Dios, he padecido estas cosas por todos, para que no padezcan, si se arrepienten; mas si no se arrepienten, tendrán que padecer así como yo... padecimiento que hizo que yo, Dios, el mayor de todos, temblara a causa del dolor y sangrara por cada poro..."
    },
    {
        book: "D&C",
        reference: "Doctrina y Convenios 19:23",
        key_phrase: "Aprende de mí, y escucha mis palabras",
        full_text: "Aprende de mí, y escucha mis palabras; camina en la mansedumbre de mi Espíritu, y en mí tendrás paz."
    },
    {
        book: "D&C",
        reference: "Doctrina y Convenios 25:13",
        key_phrase: "Expón las cosas que se te han dado en mis escrituras",
        full_text: "Por tanto, levanta tu corazón y regocíjate, y adhiérete a los convenios que has hecho. Continúa en el espíritu de mansedumbre, y ten cuidado del orgullo. Que tu alma se deleite en tu esposo y en la gloria que ha de venir. Conserva mis mandamientos continuamente, y recibirás una corona de rectitud. Y excepto que hagas esto, donde yo, el Señor, estoy, no podrás venir. Y además, te digo, que no traducirás más ahora, sino hasta que hayas terminado lo que he mandado; después podrás traducir otra vez. Y excepto que hagas esto, he aquí, no tendrás más don, y quitaré las cosas que te he confiado. Y ahora, de cierto, de cierto te digo que no debes escribir por interpretación, sino por el Espíritu que te será dado en el principio mismo. Y si pidiereis, recibiréis revelación tras revelación, conocimiento sobre conocimiento, a fin de que conozcáis los misterios y las cosas apacibles, aquello que trae gozo, aquello que trae la vida eterna."
    },
    {
        book: "D&C",
        reference: "Doctrina y Convenios 46:33",
        key_phrase: "Sed fieles y guardad mis mandamientos",
        full_text: "Y ahora, hermanos, si sois fieles y guardáis mis mandamientos, y perseveráis hasta el fin, recibiréis una corona de vida eterna en la mansión que mi Padre ha preparado para vosotros."
    },
    {
        book: "D&C",
        reference: "Doctrina y Convenios 58:27",
        key_phrase: "Los hombres deben estar anhelosamente ocupados en una causa buena",
        full_text: "De cierto te digo que los hombres deben estar anhelosamente ocupados en una causa buena, y hacer muchas cosas de su propia voluntad y efectuar mucha justicia; porque en ellos está el poder, y en esto son sus propios agentes."
    },
    {
        book: "D&C",
        reference: "Doctrina y Convenios 58:42–43",
        key_phrase: "He aquí, quien se ha arrepentido de sus pecados es perdonado",
        full_text: "He aquí, quien se ha arrepentido de sus pecados, es perdonado; y yo, el Señor, no los recuerdo más. Por esto sabréis si un hombre se arrepiente de sus pecados: He aquí, los confesará y los abandonará."
    },
    {
        book: "D&C",
        reference: "Doctrina y Convenios 64:9–11",
        key_phrase: "Yo, el Señor, perdonaré a quien sea mi voluntad perdonar",
        full_text: "Por tanto, os digo que debéis perdonaros los unos a los otros; pues el que no perdona las ofensas de su hermano, queda condenado ante el Señor, porque en él permanece el mayor pecado. Yo, el Señor, perdonaré a quien sea mi voluntad perdonar, mas a vosotros os es requerido perdonar a todos los hombres. Y debéis decir en vuestros corazones: Juzgue Dios entre tú y yo, y te recompense según tus hechos."
    },
    {
        book: "D&C",
        reference: "Doctrina y Convenios 76:22–24",
        key_phrase: "Por él, por medio de él, y de él, los mundos son y fueron creados",
        full_text: "Y ahora, después de los muchos testimonios que se han dado de él, éste es el testimonio, el último de todos, que nosotros damos de él: ¡Que vive! Porque lo vimos, sí, a la diestra de Dios; y oímos la voz testificar que él es el Unigénito del Padre; que por él, por medio de él, y de él, los mundos son y fueron creados, y sus habitantes son engendrados hijos e hijas para Dios."
    },
    {
        book: "D&C",
        reference: "Doctrina y Convenios 76:40–41",
        key_phrase: "Éste es el evangelio, las buenas nuevas",
        full_text: "Éste es el evangelio, las buenas nuevas que la voz del cielo nos testificó: Que él vino al mundo, sí, Jesús, para ser crucificado por el mundo, y para llevar los pecados del mundo, y para santificarlo, y para limpiarlo de toda iniquidad; para que por medio de él fuesen salvos todos los que el Padre había puesto en su poder y había hecho por medio de él."
    },
    {
        book: "D&C",
        reference: "Doctrina y Convenios 78:19",
        key_phrase: "Y el que recibe todas las cosas con gratitud será glorificado",
        full_text: "Y el que recibe todas las cosas con gratitud será glorificado; y le serán añadidas las cosas de esta tierra, hasta cien tantos, sí, y más."
    },
    {
        book: "D&C",
        reference: "Doctrina y Convenios 82:10",
        key_phrase: "Yo, el Señor, estoy obligado cuando hacéis lo que os digo",
        full_text: "Yo, el Señor, estoy obligado cuando hacéis lo que os digo; mas cuando no hacéis lo que os digo, ninguna promesa tenéis."
    },
    {
        book: "D&C",
        reference: "Doctrina y Convenios 88:124",
        key_phrase: "Cesad de ser ociosos; cesad de ser impuros",
        full_text: "Cesad de ser ociosos; cesad de ser impuros; cesad de criticaros el uno al otro; cesad de dormir más de lo necesario; retiráos temprano a vuestros lechos para que no os fatiguéis; levantaos temprano para que vuestros cuerpos y vuestras mentes sean vigorizados."
    },
    {
        book: "D&C",
        reference: "Doctrina y Convenios 89:18–21",
        key_phrase: "Todos los santos que se acuerden de guardar y hacer estas cosas",
        full_text: "Y todos los santos que se acuerden de guardar y hacer estas cosas, obedeciendo los mandamientos, recibirán salud en el ombligo y médula en los huesos; y hallarán sabiduría y grandes tesoros de conocimiento, sí, tesoros escondidos; y correrán sin fatigarse, y andarán sin desmayar. Y yo, el Señor, les doy la promesa de que el ángel destructor pasará de ellos, como de los hijos de Israel, y no los matará."
    },
    {
        book: "D&C",
        reference: "Doctrina y Convenios 107:8",
        key_phrase: "El Sacerdocio de Melquisedec tiene el derecho de presidir",
        full_text: "El Sacerdocio de Melquisedec tiene el derecho de presidir, y tiene poder y autoridad sobre todos los oficios de la iglesia en todas las edades del mundo, para administrar en las cosas espirituales."
    },
    {
        book: "D&C",
        reference: "Doctrina y Convenios 121:36, 41–42",
        key_phrase: "Los derechos del sacerdocio están inseparablemente unidos a los poderes del cielo",
        full_text: "Que los derechos del sacerdocio están inseparablemente unidos a los poderes del cielo, y que éstos no pueden ser gobernados ni manejados sino conforme a los principios de la rectitud... Ningún poder o influencia se puede ni se debe mantener en virtud del sacerdocio, sino por persuasión, por longanimidad, por gentileza y mansedumbre, y por amor sincero; por bondad y por conocimiento puro..."
    },
    {
        book: "D&C",
        reference: "Doctrina y Convenios 130:22–23",
        key_phrase: "El Padre tiene un cuerpo de carne y huesos",
        full_text: "El Padre tiene un cuerpo de carne y huesos, tangible como el del hombre; así también el Hijo; pero el Espíritu Santo no tiene un cuerpo de carne y huesos, sino que es un personaje de Espíritu. De no ser así, el Espíritu Santo no podría morar en nosotros. El hombre fue también en el principio con Dios. La inteligencia, o sea, la luz de verdad, no fue creada ni hecha, ni tampoco lo puede ser."
    },
    {
        book: "D&C",
        reference: "Doctrina y Convenios 131:1–4",
        key_phrase: "En la gloria celestial hay tres cielos o grados",
        full_text: "En la gloria celestial hay tres cielos o grados; y para obtener el más alto, el hombre debe entrar en este orden del sacerdocio [es decir, el nuevo y sempiterno convenio del matrimonio]; y si no lo hace, no puede obtenerlo. Puede entrar en el otro, pero ése es el límite de su reino; no puede tener aumento."
    }
];

// RESUMEN:
// Antiguo Testamento: 25 escrituras
// Nuevo Testamento: 25 escrituras
// Libro de Mormón: 25 escrituras
// Doctrina y Convenios: 25 escrituras
// TOTAL: 100 escrituras

export const seedScriptures = async () => {
    try {
        const scriptureRepository = getRepository(Scripture);
        const count = await scriptureRepository.count();
        
        if (count === 0) {
            await scriptureRepository.save(scriptureData);
            console.log("✅ 100 escrituras insertadas en la base de datos");
        } else {
            console.log("✅ Ya existen escrituras en la base de datos");
        }
    } catch (error) {
        console.error("❌ Error insertando escrituras:", error);
    }
};