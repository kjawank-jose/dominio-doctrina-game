import { getRepository } from "typeorm";
import { Scripture } from "../models/Scripture";

export const scriptureData = [
  {
    "book": "AT",
    "reference": "Moisés 1:39",
    "key_phrase": "Esta es mi obra y mi gloria",
    "full_text": "Porque, he aquí, esta es mi obra y mi gloria: llevar a cabo la inmortalidad y la vida eterna del hombre."
  },
  {
    "book": "AT",
    "reference": "Moisés 7:18",
    "key_phrase": "Eran uno en corazón y voluntad",
    "full_text": "Y el Señor llamó Sion a su pueblo, porque eran uno en corazón y voluntad, y vivían en justicia; y no había pobres entre ellos."
  },
  {
    "book": "AT",
    "reference": "Abraham 2:9-11",
    "key_phrase": "Este ministerio y sacerdocio a todas las naciones",
    "full_text": "9 Y haré de ti una nación grande y te bendeciré sobremanera, y engrandeceré tu nombre entre todas las naciones, y serás una bendición para tu descendencia después de ti, para que en sus manos lleven este ministerio y sacerdocio a todas las naciones.\n\n10 Y las bendeciré mediante tu nombre; pues cuantos reciban este evangelio serán llamados por tu nombre; y serán considerados tu descendencia, y se levantarán y te bendecirán como padre de ellos.\n\n11 Y bendeciré a los que te bendijeren, y maldeciré a los que te maldijeren; y en ti y en tu descendencia serán bendecidas todas las familias de la tierra con las bendiciones del evangelio, que son las bendiciones de salvación, sí, de vida eterna."
  },
  {
    "book": "AT",
    "reference": "Abraham 3:22-23",
    "key_phrase": "Organizados antes que existiera el mundo",
    "full_text": "22 Y el Señor me había mostrado a mí, Abraham, las inteligencias que fueron organizadas antes que existiera el mundo; y entre todas estas había muchas de las nobles y grandes.\n\n23 Y vio Dios que estas almas eran buenas, y estaba en medio de ellas, y dijo: A estos haré mis gobernantes; pues estaba entre aquellos que eran espíritus, y vio que eran buenos; y me dijo: Abraham, tú eres uno de ellos; fuiste escogido antes de nacer."
  },
  {
    "book": "AT",
    "reference": "Génesis 1:26-27",
    "key_phrase": "Creó Dios al hombre a su imagen",
    "full_text": "26 Y dijo Dios: Hagamos al hombre a nuestra imagen, conforme a nuestra semejanza; y tenga dominio sobre los peces del mar, y sobre las aves de los cielos, y sobre las bestias, y sobre toda la tierra y sobre todo animal que se arrastra sobre la tierra.\n\n27 Y creó Dios al hombre a su imagen, a imagen de Dios lo creó; varón y hembra los creó."
  },
  {
    "book": "AT",
    "reference": "Génesis 2:24",
    "key_phrase": "Serán una sola carne",
    "full_text": "Por tanto, dejará el hombre a su padre y a su madre, y se allegará a su mujer, y serán una sola carne."
  },
  {
    "book": "AT",
    "reference": "Génesis 39:9",
    "key_phrase": "¿Cómo haría yo este gran mal y pecaría contra Dios?",
    "full_text": "No hay otro mayor que yo en esta casa, y ninguna cosa me ha reservado sino a ti, por cuanto tú eres su esposa; ¿cómo, pues, haría yo este gran mal y pecaría contra Dios?"
  },
  {
    "book": "AT",
    "reference": "Éxodo 20:3-17",
    "key_phrase": "Los Diez Mandamientos",
    "full_text": "3 No tendrás dioses ajenos delante de mí.\n\n4 No te harás imagen, ni ninguna semejanza de cosa alguna que esté arriba en el cielo, ni abajo en la tierra, ni en las aguas debajo de la tierra.\n\n5 No te inclinarás a ellas, ni las honrarás, porque yo soy Jehová tu Dios, fuerte, celoso, que visito la maldad de los padres sobre los hijos hasta la tercera y la cuarta generación de los que me aborrecen,\n\n6 y que hago misericordia a millares, a los que me aman y guardan mis mandamientos.\n\n7 No tomarás el nombre de Jehová tu Dios en vano, porque no dará por inocente Jehová al que tomare su nombre en vano.\n\n8 Acuérdate del día del reposo para santificarlo.\n\n9 Seis días trabajarás y harás toda tu obra,\n\n10 mas el séptimo día es reposo para Jehová tu Dios; no harás en él obra alguna, tú, ni tu hijo, ni tu hija, ni tu siervo, ni tu criada, ni tu bestia, ni el extranjero que está dentro de tus puertas.\n\n11 Porque en seis días hizo Jehová los cielos y la tierra, el mar y todas las cosas que en ellos hay, y reposó en el séptimo día; por tanto, Jehová bendijo el día de reposo y lo santificó.\n\n12 Honra a tu padre y a tu madre, para que tus días se alarguen en la tierra que Jehová tu Dios te da.\n\n13 No matarás.\n\n14 No cometerás adulterio.\n\n15 No hurtarás.\n\n16 No dirás contra tu prójimo falso testimonio.\n\n17 No codiciarás la casa de tu prójimo; no codiciarás la esposa de tu prójimo, ni su siervo, ni su criada, ni su buey, ni su asno, ni cosa alguna de tu prójimo."
  },
  {
    "book": "AT",
    "reference": "Josué 24:15",
    "key_phrase": "Escogeos hoy a quién sirváis",
    "full_text": "Y si mal os parece servir a Jehová, escogeos hoy a quién sirváis; si a los dioses a quienes sirvieron vuestros padres, cuando estuvieron al otro lado del río, o a los dioses de los amorreos en cuya tierra habitáis; pero yo y mi casa serviremos a Jehová."
  },
  {
    "book": "AT",
    "reference": "Salmos 24:3-4",
    "key_phrase": "El limpio de manos y puro de corazón",
    "full_text": "3 ¿Quién subirá al monte de Jehová? ¿Y quién estará en su lugar santo?\n\n4 El limpio de manos y puro de corazón, el que no ha elevado su alma a la vanidad ni jurado con engaño."
  },
  {
    "book": "AT",
    "reference": "Proverbios 3:5-6",
    "key_phrase": "Confía en Jehová con todo tu corazón",
    "full_text": "5 Confía en Jehová con todo tu corazón, y no te apoyes en tu propia prudencia.\n\n6 Reconócelo en todos tus caminos, y él enderezará tus veredas."
  },
  {
    "book": "AT",
    "reference": "Isaías 1:18",
    "key_phrase": "Como la nieve serán emblanquecidos",
    "full_text": "Venid ahora, dice Jehová, y razonemos juntos: aunque vuestros pecados sean como la grana, como la nieve serán emblanquecidos; aunque sean rojos como el carmesí, vendrán a ser como blanca lana."
  },
  {
    "book": "AT",
    "reference": "Isaías 5:20",
    "key_phrase": "Ay de los que a lo malo llaman bueno",
    "full_text": "¡Ay de los que a lo malo llaman bueno, y a lo bueno, malo; que hacen de la luz tinieblas y de las tinieblas luz; que ponen lo amargo por dulce y lo dulce por amargo!"
  },
  {
    "book": "AT",
    "reference": "Isaías 29:13-14",
    "key_phrase": "Una obra maravillosa y un prodigio",
    "full_text": "13 Dice, pues, el Señor: Porque este pueblo se me acerca con su boca y con sus labios me honra, pero ha alejado su corazón de mí, y su temor de mí ha sido enseñado por mandamiento de hombres;\n\n14 por tanto, he aquí que nuevamente haré una obra maravillosa entre este pueblo, una obra maravillosa y un prodigio; porque perecerá la sabiduría de sus sabios, y se desvanecerá la prudencia de sus prudentes."
  },
  {
    "book": "AT",
    "reference": "Isaías 53:3-5",
    "key_phrase": "Ciertamente llevó nuestras enfermedades",
    "full_text": "3 Despreciado y desechado entre los hombres, varón de dolores y experimentado en quebranto; y como que escondimos de él el rostro, fue menospreciado y no lo estimamos.\n\n4 Ciertamente llevó él nuestras enfermedades y sufrió nuestros dolores, y nosotros le tuvimos por azotado, herido por Dios y afligido.\n\n5 Mas él herido fue por nuestras transgresiones, molido por nuestras iniquidades; el castigo de nuestra paz fue sobre él, y por sus heridas fuimos nosotros sanados."
  },
  {
    "book": "AT",
    "reference": "Isaías 58:6-7",
    "key_phrase": "Las bendiciones del ayuno apropiado",
    "full_text": "6 ¿No es más bien el ayuno que yo escogí: desatar las ligaduras de la maldad, soltar las cargas de opresión, y dejar libres a los quebrantados y romper todo yugo?\n\n7 ¿No consiste en que compartas tu pan con el hambriento y a los pobres errantes alojes en tu casa; en que cuando veas al desnudo, lo cubras y no te escondas del que es tu propia carne?"
  },
  {
    "book": "AT",
    "reference": "Isaías 58:13-14",
    "key_phrase": "Retráete de hacer tu voluntad en mi día santo",
    "full_text": "13 Si retraes del día de reposo tu pie, de hacer tu voluntad en mi día santo, y lo llamas delicia, santo, glorioso de Jehová, y lo veneras, no andando en tus propios caminos, ni buscando tu propia voluntad ni hablando tus propias palabras,\n\n14 entonces te deleitarás en Jehová; y yo te haré cabalgar sobre las alturas de la tierra y te daré a comer la heredad de Jacob, tu padre, porque la boca de Jehová lo ha hablado."
  },
  {
    "book": "AT",
    "reference": "Jeremías 1:4-5",
    "key_phrase": "Antes que te formase en el vientre",
    "full_text": "4 Vino, pues, la palabra de Jehová a mí, diciendo:\n\n5 Antes que te formase en el vientre, te conocí; y antes que nacieses, te santifiqué; te di por profeta a las naciones."
  },
  {
    "book": "AT",
    "reference": "Ezequiel 3:16-17",
    "key_phrase": "El profeta es atalaya a la casa de Israel",
    "full_text": "16 Y aconteció que al cabo de los siete días vino a mí la palabra de Jehová, diciendo:\n\n17 Hijo de hombre, yo te he puesto por atalaya a la casa de Israel; oirás, pues, tú la palabra de mi boca y los amonestarás de mi parte."
  },
  {
    "book": "AT",
    "reference": "Ezequiel 37:15-17",
    "key_phrase": "La Biblia y el Libro de Mormón serán uno solo",
    "full_text": "15 Y vino a mí la palabra de Jehová, diciendo:\n\n16 Y tú, hijo de hombre, toma ahora un palo y escribe en él: Para Judá, y para los hijos de Israel, sus compañeros. Toma después otro palo y escribe en él: Para José, palo de Efraín, y para toda la casa de Israel, sus compañeros.\n\n17 Júntalos luego el uno con el otro, para que sean uno solo, y serán uno solo en tu mano."
  },
  {
    "book": "AT",
    "reference": "Daniel 2:44-45",
    "key_phrase": "Dios levantará un reino que no será jamás destruido",
    "full_text": "44 Y en los días de estos reyes, el Dios del cielo levantará un reino que no será jamás destruido ni será dejado el reino a otro pueblo; despedazará y consumirá a todos estos reinos, pero él permanecerá para siempre.\n\n45 De la manera que viste que del monte fue cortada una piedra, no con mano, la cual despedazó el hierro, el bronce, el barro cocido, la plata y el oro; el gran Dios ha hecho saber al rey lo que ha de acontecer en lo por venir; y el sueño es verdadero, y fiel su interpretación."
  },
  {
    "book": "AT",
    "reference": "Amós 3:7",
    "key_phrase": "Jehová revela su secreto a sus siervos los profetas",
    "full_text": "Porque no hará nada Jehová el Señor sin que revele su secreto a sus siervos los profetas."
  },
  {
    "book": "AT",
    "reference": "Malaquías 3:8-10",
    "key_phrase": "Las bendiciones de pagar el diezmo",
    "full_text": "8 ¿Robará el hombre a Dios? Pues vosotros me habéis robado. Y dijisteis: ¿En qué te hemos robado? En vuestros diezmos y ofrendas.\n\n9 Malditos sois con maldición, porque vosotros, la nación toda, me habéis robado.\n\n10 Traed todos los diezmos al alfolí, y haya alimento en mi casa; y probadme ahora en esto, dice Jehová de los ejércitos, si no os abriré las ventanas de los cielos y derramaré sobre vosotros bendición hasta que sobreabunde."
  },
  {
    "book": "AT",
    "reference": "Malaquías 4:5-6",
    "key_phrase": "Elías hará volver el corazón de los hijos hacia los padres",
    "full_text": "5 He aquí, yo os envío a Elías el profeta antes que venga el día de Jehová, grande y terrible.\n\n6 Él hará volver el corazón de los padres hacia los hijos, y el corazón de los hijos hacia los padres, no sea que yo venga y hiera la tierra con maldición."
  },
  {
    "book": "NT",
    "reference": "Mateo 5:14-16",
    "key_phrase": "Así alumbre vuestra luz delante de los hombres",
    "full_text": "14 Vosotros sois la luz del mundo; una ciudad asentada sobre un monte no se puede esconder.\n\n15 Ni se enciende una vela y se pone debajo de un almud, sino sobre el candelero, y alumbra a todos los que están en casa.\n\n16 Así alumbre vuestra luz delante de los hombres, para que vean vuestras buenas obras y glorifiquen a vuestro Padre que está en los cielos."
  },
  {
    "book": "NT",
    "reference": "Mateo 11:28-30",
    "key_phrase": "Venid a mí todos los que estáis trabajados y cargados",
    "full_text": "28 Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar.\n\n29 Llevad mi yugo sobre vosotros y aprended de mí, que soy manso y humilde de corazón, y hallaréis descanso para vuestras almas.\n\n30 Porque mi yugo es fácil y ligera mi carga."
  },
  {
    "book": "NT",
    "reference": "Mateo 16:15-19",
    "key_phrase": "A ti te daré las llaves del reino de los cielos",
    "full_text": "15 Él les dijo: Y vosotros, ¿quién decís que soy yo?\n\n16 Respondiendo Simón Pedro, dijo: Tú eres el Cristo, el Hijo del Dios viviente.\n\n17 Y respondiendo Jesús, le dijo: Bienaventurado eres, Simón hijo de Jonás, porque no te lo reveló carne ni sangre, sino mi Padre que está en los cielos.\n\n18 Y yo también te digo que tú eres Pedro, y sobre esta roca edificaré mi iglesia, y las puertas del infierno no prevalecerán contra ella.\n\n19 Y a ti te daré las llaves del reino de los cielos, y todo lo que atares en la tierra será atado en los cielos; y todo lo que desatares en la tierra será desatado en los cielos."
  },
  {
    "book": "NT",
    "reference": "Mateo 22:36-39",
    "key_phrase": "Amarás al Señor tu Dios y a tu prójimo",
    "full_text": "36 Maestro, ¿cuál es el gran mandamiento en la ley?\n\n37 Jesús le dijo: Amarás al Señor tu Dios con todo tu corazón, y con toda tu alma, y con toda tu mente.\n\n38 Este es el primero y grande mandamiento.\n\n39 Y el segundo es semejante a este: Amarás a tu prójimo como a ti mismo."
  },
  {
    "book": "NT",
    "reference": "Mateo 28:19-20",
    "key_phrase": "Id, y haced discípulos a todas las naciones",
    "full_text": "19 Por tanto, id, y haced discípulos a todas las naciones, bautizándolos en el nombre del Padre, y del Hijo, y del Espíritu Santo.\n\n20 Enseñándoles que guarden todas las cosas que os he mandado; y he aquí, yo estoy con vosotros todos los días, hasta el fin del mundo."
  },
  {
    "book": "NT",
    "reference": "Lucas 2:10-12",
    "key_phrase": "Os ha nacido un Salvador",
    "full_text": "10 Pero el ángel les dijo: No temáis, porque he aquí os doy nuevas de gran gojo, que serán para todo el pueblo.\n\n11 Que os ha nacido hoy, en la ciudad de David, un Salvador, que es Cristo el Señor.\n\n12 Y esto os servirá de señal: Hallaréis al niño envuelto en pañales, acostado en un pesebre."
  },
  {
    "book": "NT",
    "reference": "Lucas 22:19-20",
    "key_phrase": "Haced esto en memoria de mí",
    "full_text": "19 Entonces tomó el pan, y habiendo dado gracias, lo partió y les dio, diciendo: Esto es mi cuerpo, que por vosotros es dado; haced esto en memoria de mí.\n\n20 Asimismo, tomó también la copa, después que hubo cenado, diciendo: Esta copa es el nuevo convenio en mi sangre, que por vosotros se derrama."
  },
  {
    "book": "NT",
    "reference": "Lucas 24:36-39",
    "key_phrase": "Un espíritu no tiene carne ni huesos",
    "full_text": "36 Y mientras ellos aún hablaban de estas cosas, Jesús se puso en medio de ellos y les dijo: Paz a vosotros.\n\n37 Pero ellos, espantados y atemorizados, pensaban que veían un espíritu.\n\n38 Y les dijo: ¿Por qué estáis turbados, y por qué surgen dudas en vuestros corazones?\n\n39 Mirad mis manos y mis pies, que yo mismo soy; palpad y ved, porque un espíritu no tiene carne ni huesos como veis que yo tengo."
  },
  {
    "book": "NT",
    "reference": "Juan 3:5",
    "key_phrase": "Nacer de agua y del Espíritu",
    "full_text": "Respondió Jesús: De cierto, de cierto te digo que el que no naciere de agua y del Espíritu no puede entrar en el reino de Dios."
  },
  {
    "book": "NT",
    "reference": "Juan 3:16",
    "key_phrase": "Dios amó al mundo",
    "full_text": "Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree no se pierda, mas tenga vida eterna."
  },
  {
    "book": "NT",
    "reference": "Juan 7:17",
    "key_phrase": "Conocerá si la doctrina es de Dios",
    "full_text": "El que quiera hacer la voluntad de él conocerá si la doctrina es de Dios o si yo hablo por mí mismo."
  },
  {
    "book": "NT",
    "reference": "Juan 14:6",
    "key_phrase": "Yo soy el camino, la verdad y la vida",
    "full_text": "Jesús le dijo: Yo soy el camino, y la verdad, y la vida; nadie viene al Padre, sino por mí."
  },
  {
    "book": "NT",
    "reference": "Juan 17:3",
    "key_phrase": "Esta es la vida eterna",
    "full_text": "Y esta es la vida eterna: que te conozcan a ti, el único Dios verdadero, y a Jesucristo, a quien has enviado."
  },
  {
    "book": "NT",
    "reference": "1 Corintios 6:19-20",
    "key_phrase": "Vuestro cuerpo es templo del Espíritu Santo",
    "full_text": "19 ¿O no sabéis que vuestro cuerpo es templo del Espíritu Santo, que está en vosotros, el que tenéis de Dios, y que no sois vuestros?\n\n20 Porque habéis sido comprados por precio; glorificad, pues, a Dios en vuestro cuerpo y en vuestro espíritu, los cuales son de Dios."
  },
  {
    "book": "NT",
    "reference": "1 Corintios 11:11",
    "key_phrase": "Ni el varón sin la mujer, ni la mujer sin el varón",
    "full_text": "Pero en el Señor, ni el varón es sin la mujer, ni la mujer sin el varón."
  },
  {
    "book": "NT",
    "reference": "1 Corintios 15:20-22",
    "key_phrase": "En Cristo todos serán vivificados",
    "full_text": "20 Pero ahora Cristo ha resucitado de entre los muertos; y llegó a ser primicias de los que durmieron.\n\n21 Porque por cuanto la muerte entró por un hombre, también por un hombre la resurrección de los muertos.\n\n22 Porque así como en Adán todos mueren, así también en Cristo todos serán vivificados."
  },
  {
    "book": "NT",
    "reference": "1 Corintios 15:40-42",
    "key_phrase": "Cuerpos celestiales y terrestres",
    "full_text": "40 Y hay cuerpos celestiales, y cuerpos terrestres; mas ciertamente una es la gloria de los celestiales, y otra la de los terrestres.\n\n41 Una es la gloria del sol, y otra la gloria de la luna, y otra la gloria de las estrellas, pues una estrella es diferente de otra en gloria.\n\n42 Así también es la resurrección de los muertos. Se siembra en corrupción, resucitará en incorrupción."
  },
  {
    "book": "NT",
    "reference": "2 Tesalonicenses 2:1-3",
    "key_phrase": "No vendrá sin que antes venga la apostasía",
    "full_text": "1 Pero os rogamos, hermanos, en cuanto a la venida de nuestro Señor Jesucristo, y a nuestro recogimiento con él,\n\n2 que no cambiéis fácilmente vuestro modo de pensar, ni os conturbéis, ni por espíritu, ni por palabra ni por carta como si fuera nuestra, en el sentido de que el día del Señor está cerca.\n\n3 No os engañe nadie de ninguna manera, porque no vendrá sin que antes venga la apostasía, y se manifieste el hombre de pecado, el hijo de perdición."
  },
  {
    "book": "NT",
    "reference": "2 Timoteo 3:15-17",
    "key_phrase": "Las Sagradas Escrituras te hacen sabio",
    "full_text": "15 y que desde la niñez has sabido las Sagradas Escrituras, las cuales te pueden hacer sabio para la salvación por la fe que es en Cristo Jesús.\n\n16 Toda Escritura es inspirada por Dios y útil para enseñar, para reprender, para corregir, para instruir en justicia,\n\n17 a fin de que el hombre de Dios sea perfecto, enteramente instruido para toda buena obra."
  },
  {
    "book": "NT",
    "reference": "Hebreos 12:9",
    "key_phrase": "Padre de los espíritus",
    "full_text": "Por otra parte, tuvimos a nuestros padres terrenales que nos disciplinaban y los reverenciábamos; ¿por qué no obedeceremos mucho mejor al Padre de los espíritus, y viviremos?"
  },
  {
    "book": "NT",
    "reference": "Santiago 1:5-6",
    "key_phrase": "Pedid sabiduría a Dios",
    "full_text": "5 Y si alguno de vosotros tiene falta de sabiduría, pídala a Dios, quien da a todos abundantemente y sin reproche, y le será dada.\n\n6 Pero pida con fe, no dudando nada, porque el que duda es semejante a la ola del mar, que es movida por el viento y echada de una parte a otra."
  },
  {
    "book": "NT",
    "reference": "Santiago 2:17-18",
    "key_phrase": "La fe sin obras está muerta",
    "full_text": "17 Así también la fe, si no tiene obras, es muerta en sí misma.\n\n18 Pero alguno dirá: Tú tienes fe, y yo tengo obras; muéstrame tu fe sin tus obras, y yo te mostraré mi fe por mis obras."
  },
  {
    "book": "NT",
    "reference": "1 Pedro 4:6",
    "key_phrase": "Evangelio predicado a los muertos",
    "full_text": "Porque por esto también ha sido predicado el evangelio a los muertos; para que sean juzgados en la carne según los hombres, pero vivan en el espíritu según Dios."
  },
  {
    "book": "NT",
    "reference": "Apocalipsis 20:12",
    "key_phrase": "Juzgados según sus obras",
    "full_text": "Y vi a los muertos, grandes y pequeños, de pie ante Dios; y los libros fueron abiertos, y otro libro fue abierto, el cual es el libro de la vida; y fueron juzgados los muertos por las cosas que estaban escritas en los libros, según sus obras."
  },
  {
    "book": "LM",
    "reference": "1 Nefi 3:7",
    "key_phrase": "Iré y haré lo que el Señor ha mandado",
    "full_text": "Y aconteció que yo, Nefi, dije a mi padre: Iré y haré lo que el Señor ha mandado, porque sé que él nunca da mandamientos a los hijos de los hombres sin prepararles la vía para que cumplan lo que les ha mandado."
  },
  {
    "book": "LM",
    "reference": "2 Nefi 2:25",
    "key_phrase": "Adán cayó para que los hombres existiesen",
    "full_text": "Adán cayó para que los hombres existiesen; y existen los hombres para que tengan gozo."
  },
  {
    "book": "LM",
    "reference": "2 Nefi 2:27",
    "key_phrase": "Libres para escoger la libertad y la vida eterna",
    "full_text": "Por consiguiente, los hombres son libres según la carne; y les son dadas todas las cosas que para ellos son propias. Y son libres para escoger la libertad y la vida eterna, por medio del gran Mediador de todos los hombres, o escoger la cautividad y la muerte, según la cautividad y el poder del diablo; pues él busca que todos los hombres sean miserables como él."
  },
  {
    "book": "LM",
    "reference": "2 Nefi 26:33",
    "key_phrase": "Todos son iguales ante Dios",
    "full_text": "Porque ninguna de estas iniquidades viene del Señor, porque él hace lo que es bueno entre los hijos de los hombres; y nada hace que no sea claro para los hijos de los hombres; y él invita a todos ellos a que vengan a él y participen de su bondad; y a nadie de los que a él vienen desecha, sean negros o blancos, esclavos o libres, varones o mujeres; y se acuerda de los paganos; y todos son iguales ante Dios, tanto los judíos como los gentiles."
  },
  {
    "book": "LM",
    "reference": "2 Nefi 28:30",
    "key_phrase": "Línea por línea, precepto por precepto",
    "full_text": "Porque he aquí, así dice el Señor Dios: Daré a los hijos de los hombres línea por línea, precepto por precepto, un poco aquí y un poco allá; y benditos son aquellos que escuchan mis preceptos y prestan atención a mis consejos, porque aprenderán sabiduría; pues a quien reciba, le daré más; y a los que digan: Tenemos bastante, les será quitado aun lo que tuvieren."
  },
  {
    "book": "LM",
    "reference": "2 Nefi 32:3",
    "key_phrase": "Deleitaos en las palabras de Cristo",
    "full_text": "Deleitaos en las palabras de Cristo; porque he aquí, las palabras de Cristo os dirán todas las cosas que debéis hacer."
  },
  {
    "book": "LM",
    "reference": "2 Nefi 32:8-9",
    "key_phrase": "Debéis orar siempre",
    "full_text": "8 Y ahora bien, amados hermanos míos, percibo que aún estáis meditando en vuestros corazones; y me duele tener que hablaros concerniente a esto. Porque si escuchaseis al Espíritu que enseña al hombre a orar, sabríais que os es menester orar; porque el espíritu malo no enseña al hombre a orar, sino le enseña que no debe orar.\n\n9 Mas he aquí, os digo que debéis orar siempre, y no desmayar; que nada debéis hacer ante el Señor, sin que primero oréis al Padre en el nombre de Cristo, para que él os consagre vuestra acción, a fin de que vuestra obra sea para el beneficio de vuestras almas."
  },
  {
    "book": "LM",
    "reference": "Mosíah 2:17",
    "key_phrase": "Servir a vuestros semejantes es servir a Dios",
    "full_text": "Y he aquí, os digo estas cosas para que aprendáis sabiduría; para que sepáis que cuando os halléis al servicio de vuestros semejantes, solo estáis al servicio de vuestro Dios."
  },
  {
    "book": "LM",
    "reference": "Mosíah 2:41",
    "key_phrase": "Los que guardan los mandamientos son bendecidos",
    "full_text": "Y además, quisiera que consideraseis el bendito y feliz estado de aquellos que guardan los mandamientos de Dios. Porque he aquí, ellos son bendecidos en todas las cosas, tanto temporales como espirituales; y si continúan fieles hasta el fin, son recibidos en el cielo, para que así moren con Dios en un estado de interminable felicidad. ¡Oh recordad, recordad que estas cosas son verdaderas!, porque el Señor Dios lo ha declarado."
  },
  {
    "book": "LM",
    "reference": "Mosíah 3:19",
    "key_phrase": "Despojarse del hombre natural",
    "full_text": "Porque el hombre natural es enemigo de Dios, y lo ha sido desde la caída de Adán, y lo será para siempre jamás, a menos que se someta al influjo del Santo Espíritu, y se despoje del hombre natural, y se haga santo por la expiación de Cristo el Señor, y se vuelva como un niño: sumiso, manso, humilde, paciente, lleno de amor y dispuesto a someterse a cuanto el Señor juzgue conveniente infligir sobre él, tal como un niño se somete a su padre."
  },
  {
    "book": "LM",
    "reference": "Mosíah 4:9",
    "key_phrase": "Creed en Dios y en su poder",
    "full_text": "Creed en Dios; creed que él existe, y que creó todas las cosas, tanto en el cielo como en la tierra; creed que él tiene toda sabiduría y todo poder, tanto en el cielo como en la tierra; creed que el hombre no comprende todas las cosas que el Señor puede comprender."
  },
  {
    "book": "LM",
    "reference": "Mosíah 18:8-10",
    "key_phrase": "Bautismo como testimonio del convenio",
    "full_text": "8 Y aconteció que les dijo: He aquí las aguas de Mormón (porque así se llamaban); y ya que deseáis entrar en el redil de Dios y ser llamados su pueblo, y estáis dispuestos a llevar las cargas los unos de los otros para que sean ligeras;\n\n9 sí, y estáis dispuestos a llorar con los que lloran; sí, y a consolar a los que necesitan de consuelo, y ser testigos de Dios en todo tiempo, y en todas las cosas y en todo lugar en que estuviereis, aun hasta la muerte, para que seáis redimidos por Dios, y seáis contados con los de la primera resurrección, para que tengáis vida eterna;\n\n10 os digo ahora, si este es el deseo de vuestros corazones, ¿qué os impide ser bautizados en el nombre del Señor, como testimonio ante él de que habéis concertado un convenio con él de que lo serviréis y guardaréis sus mandamientos, para que él derrame su Espíritu más abundantemente sobre vosotros?"
  },
  {
    "book": "LM",
    "reference": "Alma 7:11-13",
    "key_phrase": "Él tomó sobre sí nuestros dolores",
    "full_text": "11 Y él saldrá, sufriendo dolores, aflicciones y tentaciones de todas clases; y esto para que se cumpla la palabra que dice: Tomará sobre sí los dolores y las enfermedades de su pueblo.\n\n12 Y tomará sobre sí la muerte, para soltar las ligaduras de la muerte que sujetan a su pueblo; y sus debilidades tomará él sobre sí, para que sus entrañas sean llenas de misericordia, según la carne, a fin de que según la carne sepa cómo socorrer a los de su pueblo, de acuerdo con las debilidades de ellos.\n\n13 Ahora bien, el Espíritu sabe todas las cosas; sin embargo, el Hijo de Dios padece según la carne, a fin de tomar sobre sí los pecados de su pueblo, para borrar sus transgresiones según el poder de su liberación; y he aquí, este es el testimonio que hay en mí."
  },
  {
    "book": "LM",
    "reference": "Alma 34:9-10",
    "key_phrase": "Un sacrificio infinito y eterno",
    "full_text": "9 Porque es necesario que se realice una expiación; pues según el gran plan del Dios Eterno, debe efectuarse una expiación, o de lo contrario, todo el género humano inevitablemente debe perecer; sí, todos se han endurecido; sí, todos han caído y están perdidos, y, de no ser por la expiación que es necesario que se haga, deben perecer.\n\n10 Porque es preciso que haya un gran y postrer sacrificio; sí, no un sacrificio de hombre, ni de bestia, ni de ningún género de ave; pues no será un sacrificio humano, sino debe ser un sacrificio infinito y eterno."
  },
  {
    "book": "LM",
    "reference": "Alma 39:9",
    "key_phrase": "No te dejes llevar por las concupiscencias",
    "full_text": "Hijo mío, quisiera que te arrepintieses y abandonases tus pecados, y no te dejases llevar más por las concupiscencias de tus ojos, sino que te refrenaras de todas estas cosas; porque a menos que hagas esto, de ningún modo podrás heredar el reino de Dios. ¡Oh recuerda, y comprométete, y abstente de estas cosas!"
  },
  {
    "book": "LM",
    "reference": "Alma 41:10",
    "key_phrase": "La maldad nunca fue felicidad",
    "full_text": "No vayas a suponer, porque se ha hablado concerniente a la restauración, que serás restaurado del pecado a la felicidad. He aquí, te digo que la maldad nunca fue felicidad."
  },
  {
    "book": "LM",
    "reference": "Helamán 5:12",
    "key_phrase": "Fundad vuestro fundamento en la roca de Cristo",
    "full_text": "12 Y ahora bien, recordad, hijos míos, recordad que es sobre la roca de nuestro Redentor, el cual es Cristo, el Hijo de Dios, donde debéis establecer vuestro fundamento, para que cuando el diablo lance sus impetuosos vientos, sí, sus dardos en el torbellino, sí, cuando todo su granizo y furiosa tormenta os azoten, esto no tenga poder para arrastraros al abismo de miseria y angustia sin fin, a causa de la roca sobre la cual estáis edificados, que es un fundamento seguro, un fundamento sobre el cual, si los hombres edifican, no caerán."
  },
  {
    "book": "LM",
    "reference": "3 Nefi 11:10-11",
    "key_phrase": "Yo soy Jesucristo, la luz y la vida del mundo",
    "full_text": "10 He aquí, yo soy Jesucristo, de quien los profetas testificaron que vendría al mundo.\n\n11 Y he aquí, soy la luz y la vida del mundo; y he bebido de la amarga copa que el Padre me ha dado, y he glorificado al Padre, tomando sobre mí los pecados del mundo, con lo cual me he sometido a la voluntad del Padre en todas las cosas desde el principio."
  },
  {
    "book": "LM",
    "reference": "3 Nefi 12:48",
    "key_phrase": "Sed perfectos como Cristo",
    "full_text": "Por tanto, quisiera que fueseis perfectos así como yo, o como vuestro Padre que está en los cielos es perfecto."
  },
  {
    "book": "LM",
    "reference": "3 Nefi 27:20",
    "key_phrase": "Arrepentíos y sed bautizados",
    "full_text": "Y este es el mandamiento: Arrepentíos, todos vosotros, extremos de la tierra, y venid a mí y sed bautizados en mi nombre, para que seáis santificados por la recepción del Espíritu Santo, a fin de que en el postrer día os presentéis ante mí sin mancha."
  },
  {
    "book": "LM",
    "reference": "Éter 12:6",
    "key_phrase": "No recibís testimonio sino después de la prueba de vuestra fe",
    "full_text": "6 Y ahora yo, Moroni, quisiera hablar algo concerniente a estas cosas. Quisiera mostrar al mundo que la fe es las cosas que se esperan y no se ven; por tanto, no contendáis porque no veis, porque no recibís ningún testimonio sino hasta después de la prueba de vuestra fe."
  },
  {
    "book": "LM",
    "reference": "Éter 12:27",
    "key_phrase": "Haré que las cosas débiles sean fuertes",
    "full_text": "27 Y si los hombres vienen a mí, les mostraré su debilidad. Doy a los hombres debilidad para que sean humildes; y basta mi gracia a todos los hombres que se humillan ante mí; porque si se humillan ante mí, y tienen fe en mí, entonces haré que las cosas débiles sean fuertes para ellos."
  },
  {
    "book": "LM",
    "reference": "Moroni 7:45-48",
    "key_phrase": "La caridad es el amor puro de Cristo",
    "full_text": "45 Y la caridad es sufrida y es benigna, y no tiene envidia, ni se envanece, no busca lo suyo, no se irrita fácilmente, no piensa el mal, no se regocija en la iniquidad, sino se regocija en la verdad; todo lo sufre, todo lo cree, todo lo espera, todo lo soporta.\n\n46 Por tanto, amados hermanos míos, si no tenéis caridad, no sois nada, porque la caridad nunca deja de ser. Allegaos, pues, a la caridad, que es mayor que todo, porque todas las cosas han de perecer;\n\n47 pero la caridad es el amor puro de Cristo, y permanece para siempre; y a quien la posea en el postrer día, le irá bien.\n\n48 Por consiguiente, amados hermanos míos, pedid al Padre con toda la energía de vuestros corazones, que seáis llenos de este amor que él ha otorgado a todos los que son discípulos verdaderos de su Hijo Jesucristo; para que lleguéis a ser hijos de Dios; para que cuando él aparezca, seamos semejantes a él, porque lo veremos tal como es; para que tengamos esta esperanza; para que seamos purificados así como él es puro. Amén."
  },
  {
    "book": "LM",
    "reference": "Moroni 10:4-5",
    "key_phrase": "Preguntad a Dios con corazón sincero",
    "full_text": "4 Y cuando recibáis estas cosas, quisiera exhortaros a que preguntéis a Dios el Eterno Padre, en el nombre de Cristo, si no son verdaderas estas cosas; y si pedís con un corazón sincero, con verdadera intención, teniendo fe en Cristo, él os manifestará la verdad de ellas por el poder del Espíritu Santo.\n\n5 y por el poder del Espíritu Santo podréis conocer la verdad de todas las cosas."
  },
  {
    "book": "DC",
    "reference": "José Smith—Historia 1:15-20",
    "key_phrase": "José Smith vio al Padre y al Hijo",
    "full_text": "15 Después de apartarme al lugar que previamente había designado, mirando a mi derredor y encontrándome solo, me arrodillé y empecé a elevar a Dios el deseo de mi corazón. Apenas lo hube hecho, cuando súbitamente se apoderó de mí una fuerza que me dominó por completo, y surtió tan asombrosa influencia en mí, que se me trabó la lengua, de modo que no pude hablar. Una densa obscuridad se formó alrededor de mí, y por un momento me pareció que estaba destinado a una destrucción repentina.\n\n16 Mas esforzándome con todo mi aliento por pedirle a Dios que me librara del poder de este enemigo que se había apoderado de mí, y en el momento en que estaba para hundirme en la desesperación y entregarme a la destrucción —no a una ruina imaginaria, sino al poder de un ser efectivo del mundo invisible que ejercía una fuerza tan asombrosa como yo nunca había sentido en ningún otro ser— precisamente en este momento de tan grande alarma vi una columna de luz, más brillante que el sol, directamente arriba de mi cabeza; y esta luz gradualmente descendió hasta descansar sobre mí.\n\n17 No bien se apareció, me sentí libre del enemigo que me había sujetado. Al reposar sobre mí la luz, vi en el aire arriba de mí a dos Personajes, cuyo fulgor y gloria no admiten descripción. Uno de ellos me habló, llamándome por mi nombre, y dijo, señalando al otro: Este es mi Hijo Amado: ¡Escúchalo!\n\n18 Había sido mi objeto recurrir al Señor para saber cuál de todas las sectas era la verdadera, a fin de saber a cuál unirme. Por tanto, luego que me hube recobrado lo suficiente para poder hablar, pregunté a los Personajes que estaban en la luz arriba de mí, cuál de todas las sectas era la verdadera (porque hasta ese momento nunca se me había ocurrido pensar que todas estuvieran en error), y a cuál debía unirme.\n\n19 Se me contestó que no debía unirme a ninguna, porque todas estaban en error; y el Personaje que me habló dijo que todos sus credos eran una abominación a su vista; que todos aquellos profesores se habían pervertido; que “con sus labios me honran, pero su corazón lejos está de mí; enseñan como doctrinas los mandamientos de los hombres, teniendo apariencia de piedad, mas negando el poder de ella”.\n\n20 De nuevo me mandó que no me uniera a ninguna de ellas; y muchas otras cosas me dijo que no puedo escribir en esta ocasión. Cuando otra vez volví en mí, me encontré de espaldas mirando hacia el cielo. Al retirarse la luz, me quedé sin fuerzas, pero poco después, habiéndome recobrado hasta cierto punto, volví a casa. Al apoyarme sobre la mesilla de la chimenea, mi madre me preguntó si algo me pasaba. Yo le contesté: “Pierda cuidado, todo está bien; me siento bastante bien”. Entonces le dije: “He sabido a satisfacción mía que el presbiterianismo no es verdadero”. Parece que desde los años más tiernos de mi vida el adversario sabía que yo estaba destinado a perturbar y molestar su reino; de lo contrario, ¿por qué habían de combinarse en mi contra los poderes de las tinieblas? ¿Cuál era el motivo de la oposición y persecución que se desató contra mí casi desde mi infancia?"
  },
  {
    "book": "DC",
    "reference": "Doctrina y Convenios 1:30",
    "key_phrase": "La única iglesia verdadera y viviente",
    "full_text": "Y también, para que aquellos a quienes se dieron estos mandamientos tuviesen el poder para establecer los cimientos de esta iglesia y de hacerla salir de la obscuridad y de las tinieblas, la única iglesia verdadera y viviente sobre la faz de toda la tierra, con la cual yo, el Señor, estoy bien complacido, hablando a la iglesia colectiva y no individualmente,"
  },
  {
    "book": "DC",
    "reference": "Doctrina y Convenios 1:37-38",
    "key_phrase": "Mi palabra no pasará",
    "full_text": "37 Escudriñad estos mandamientos porque son verdaderos y fieles, y las profecías y promesas que contienen se cumplirán todas.\n\n38 Lo que yo, el Señor, he dicho, yo lo he dicho, y no me disculpo; y aunque pasaren los cielos y la tierra, mi palabra no pasará, sino que toda será cumplida, sea por mi propia voz o por la voz de mis siervos, es lo mismo."
  },
  {
    "book": "DC",
    "reference": "Doctrina y Convenios 6:36",
    "key_phrase": "Mirad hacia mí en todo pensamiento",
    "full_text": "Mirad hacia mí en todo pensamiento; no dudéis; no temáis."
  },
  {
    "book": "DC",
    "reference": "Doctrina y Convenios 8:2-3",
    "key_phrase": "Hablaré a tu mente y a tu corazón",
    "full_text": "2 Sí, he aquí, hablaré a tu mente y a tu corazón por medio del Espíritu Santo que vendrá sobre ti y morará en tu corazón.\n\n3 Ahora, he aquí, este es el espíritu de revelación; he aquí, es el espíritu mediante el cual Moisés condujo a los hijos de Israel a través del mar Rojo sobre tierra seca."
  },
  {
    "book": "DC",
    "reference": "Doctrina y Convenios 13:1",
    "key_phrase": "Sacerdocio de Aarón",
    "full_text": "Sobre vosotros, mis consiervos, en el nombre del Mesías, confiero el Sacerdocio de Aarón, el cual tiene las llaves del ministerio de ángeles, y del evangelio de arrepentimiento, y del bautismo por inmersión para la remisión de pecados; y este sacerdocio nunca más será quitado de la tierra, hasta que los hijos de Leví de nuevo ofrezcan al Señor un sacrificio en rectitud."
  },
  {
    "book": "DC",
    "reference": "Doctrina y Convenios 18:10-11",
    "key_phrase": "El valor de las almas es grande",
    "full_text": "10 Recordad que el valor de las almas es grande a la vista de Dios;\n\n11 porque he aquí, el Señor vuestro Redentor padeció la muerte en la carne; por tanto, sufrió el dolor de todos los hombres, a fin de que todo hombre pudiese arrepentirse y venir a él."
  },
  {
    "book": "DC",
    "reference": "Doctrina y Convenios 18:15-16",
    "key_phrase": "Gozo por traer almas a Cristo",
    "full_text": "15 Y si acontece que trabajáis todos vuestros días proclamando el arrepentimiento a este pueblo y me traéis aun cuando fuere una sola alma, ¡cuán grande será vuestro gozo con ella en el reino de mi Padre!\n\n16 Y ahora, si vuestro gozo será grande con un alma que me hayáis traído al reino de mi Padre, ¡cuán grande no será vuestro gozo si me trajereis muchas almas!"
  },
  {
    "book": "DC",
    "reference": "Doctrina y Convenios 19:16-19",
    "key_phrase": "Yo he padecido estas cosas por todos",
    "full_text": "16 Porque he aquí, yo, Dios, he padecido estas cosas por todos, para que no padezcan, si se arrepienten;\n\n17 mas si no se arrepienten, tendrán que padecer así como yo;\n\n18 padecimiento que hizo que yo, Dios, el mayor de todos, temblara a causa del dolor y sangrara por cada poro y padeciera, tanto en el cuerpo como en el espíritu, y deseara no tener que beber la amarga copa y desmayar.\n\n19 Sin embargo, gloria sea al Padre, bebí, y acabé mis preparativos para con los hijos de los hombres."
  },
  {
    "book": "DC",
    "reference": "Doctrina y Convenios 21:4-6",
    "key_phrase": "Recibir la palabra del profeta como de mi propia boca",
    "full_text": "4 Por tanto, vosotros, es decir, la iglesia, daréis oído a todas sus palabras y mandamientos que os dará según los reciba, andando delante de mí con toda santidad;\n\n5 porque recibiréis su palabra con toda fe y paciencia como si viniera de mi propia boca.\n\n6 Porque si hacéis estas cosas, las puertas del infierno no prevalecerán contra vosotros; sí, y Dios el Señor dispersará los poderes de las tinieblas de ante vosotros, y hará sacudir los cielos para vuestro bien y para la gloria de su nombre."
  },
  {
    "book": "DC",
    "reference": "Doctrina y Convenios 29:10-11",
    "key_phrase": "Revelaré mi poder y gloria",
    "full_text": "10 porque la hora está cerca, y lo que hablaron mis apóstoles se ha de cumplir; porque acontecerá tal como dijeron;\n\n11 porque con poder y gran gloria me revelaré desde los cielos, con todas sus huestes, y moraré en rectitud con los hombres sobre la tierra mil años, y los malvados no permanecerán."
  },
  {
    "book": "DC",
    "reference": "Doctrina y Convenios 49:15-17",
    "key_phrase": "El matrimonio lo decretó Dios",
    "full_text": "15 Y además, de cierto os digo, que quien prohíbe casarse no es ordenado por Dios, porque el matrimonio lo decretó Dios para el hombre.\n\n16 Sí, y es lícito que tenga una esposa, y los dos serán una sola carne, y todo esto para que la tierra cumpla el objeto de su creación;\n\n17 y para que sea llena con la medida del hombre, conforme a la creación de este antes que el mundo fuera hecho."
  },
  {
    "book": "DC",
    "reference": "Doctrina y Convenios 58:42-43",
    "key_phrase": "Quien se arrepiente es perdonado",
    "full_text": "42 He aquí, quien se ha arrepentido de sus pecados es perdonado; y yo, el Señor, no los recuerdo más.\n\n43 Por esto podréis saber si un hombre se arrepiente de sus pecados: He aquí, los confesará y los abandonará."
  },
  {
    "book": "DC",
    "reference": "Doctrina y Convenios 64:9-11",
    "key_phrase": "Perdonad a todos los hombres",
    "full_text": "9 Por tanto, os digo que debéis perdonaros los unos a los otros; pues el que no perdona las ofensas de su hermano, queda condenado ante el Señor, porque en él permanece el mayor pecado.\n\n10 Yo, el Señor, perdonaré a quien sea mi voluntad perdonar, mas a vosotros os es requerido perdonar a todos los hombres.\n\n11 Y debéis decir en vuestros corazones: Juzgue Dios entre tú y mí, y te premie de acuerdo con tus hechos."
  },
  {
    "book": "DC",
    "reference": "Doctrina y Convenios 76:22-24",
    "key_phrase": "Por él fueron creados los mundos",
    "full_text": "22 Y ahora, después de los muchos testimonios que se han dado de él, este es el testimonio, el último de todos, que nosotros damos de él: ¡Que vive!\n\n23 Porque lo vimos, sí, a la diestra de Dios; y oímos la voz testificar que él es el Unigénito del Padre;\n\n24 que por él, por medio de él y de él los mundos son y fueron creados, y sus habitantes son engendrados hijos e hijas para Dios."
  },
  {
    "book": "DC",
    "reference": "Doctrina y Convenios 82:10",
    "key_phrase": "Estoy obligado cuando hacéis lo que os digo",
    "full_text": "Yo, el Señor, estoy obligado cuando hacéis lo que os digo; mas cuando no hacéis lo que os digo, ninguna promesa tenéis."
  },
  {
    "book": "DC",
    "reference": "Doctrina y Convenios 84:20-22",
    "key_phrase": "En sus ordenanzas se manifiesta el poder de la divinidad",
    "full_text": "20 Así que, en sus ordenanzas se manifiesta el poder de la divinidad.\n\n21 Y sin sus ordenanzas y la autoridad del sacerdocio, el poder de la divinidad no se manifiesta a los hombres en la carne;\n\n22 porque sin esto, ningún hombre puede ver la faz de Dios, sí, el Padre, y vivir."
  },
  {
    "book": "DC",
    "reference": "Doctrina y Convenios 88:118",
    "key_phrase": "Buscad conocimiento por el estudio y por la fe",
    "full_text": "Y por cuanto no todos tienen fe, buscad diligentemente y enseñaos el uno al otro palabras de sabiduría; sí, buscad palabras de sabiduría de los mejores libros; buscad conocimiento, tanto por el estudio como por la fe."
  },
  {
    "book": "DC",
    "reference": "Doctrina y Convenios 89:18-21",
    "key_phrase": "Bendiciones de la Palabra de Sabiduría",
    "full_text": "18 Y todos los santos que se acuerden de guardar y hacer estas cosas, rindiendo obediencia a los mandamientos, recibirán salud en el ombligo y médula en los huesos;\n\n19 y hallarán sabiduría y grandes tesoros de conocimiento, sí, tesoros escondidos;\n\n20 y correrán sin fatigarse, y andarán sin desmayar.\n\n21 Y yo, el Señor, les prometo que el ángel destructor pasará de ellos, como de los hijos de Israel, y no los matará. Amén."
  },
  {
    "book": "DC",
    "reference": "Doctrina y Convenios 107:8",
    "key_phrase": "El Sacerdocio de Melquisedec preside",
    "full_text": "El Sacerdocio de Melquisedec posee el derecho de presidir, y tiene poder y autoridad sobre todos los oficios en la iglesia en todas las edades del mundo, para administrar en las cosas espirituales."
  },
  {
    "book": "DC",
    "reference": "Doctrina y Convenios 121:36, 41-42",
    "key_phrase": "Los derechos del sacerdocio y la rectitud",
    "full_text": "36 Que los derechos del sacerdocio están inseparablemente unidos a los poderes del cielo, y estos no pueden ser gobernados sino conforme a los principios de la rectitud.\n\n41 Ningún poder o influencia se puede ni se debe mantener en virtud del sacerdocio, sino por persuasión, por longanimidad, benignidad, mansedumbre y por amor sincero;\n\n42 por bondad y por conocimiento puro, lo cual engrandecerá en gran manera el alma sin hipocresía y sin malicia."
  },
  {
    "book": "DC",
    "reference": "Doctrina y Convenios 130:22-23",
    "key_phrase": "El Padre y el Hijo tienen cuerpos de carne y huesos",
    "full_text": "22 El Padre tiene un cuerpo de carne y huesos, tangible como el del hombre; así también el Hijo; pero el Espíritu Santo no tiene un cuerpo de carne y huesos, sino que es un personaje de Espíritu.\n\n23 El hombre puede recibir el Espíritu Santo, y este puede descender sobre él y no permanecer con él."
},
{
"book": "DC",
"reference": "Doctrina y Convenios 131:1-4",
"key_phrase": "El nuevo y sempiterno convenio del matrimonio",
"full_text": "1 En la gloria celestial hay tres cielos o grados;\n\n2 y para alcanzar el más alto, el hombre tiene que entrar en este orden del sacerdocio [es decir, el nuevo y sempiterno convenio del matrimonio];\n\n3 y si no lo hace, no puede alcanzarlo.\n\n4 Podrá entrar en el otro, pero ese es el límite de su reino; no puede tener aumento."
},
{
"book": "DC",
"reference": "Doctrina y Convenios 135:3",
"key_phrase": "José Smith restauró el evangelio",
"full_text": "José Smith, el Profeta y Vidente del Señor, ha hecho más por la salvación del hombre en este mundo, que cualquier otro que ha vivido en él, exceptuando solo a Jesús. En el breve espacio de veinte años ha sacado a luz el Libro de Mormón, que tradujo por el don y el poder de Dios, y lo ha hecho publicar en dos continentes; ha enviado la plenitud del evangelio sempiterno, que el libro contiene, a los cuatro ángulos de la tierra; ha publicado las revelaciones y los mandamientos que integran este libro de Doctrina y Convenios, así como muchos otros sabios documentos e instrucciones para el beneficio de los hijos de los hombres; ha congregado a muchos miles de los Santos de los Últimos Días; ha fundado una gran ciudad y ha dejado un nombre y una fama que no pueden fenecer. Vivió grande y murió grande a los ojos de Dios y de su pueblo; y como la mayoría de los ungidos del Señor en tiempos antiguos, ha sellado su misión y obras con su propia sangre; y lo mismo ha hecho su hermano Hyrum. ¡En vida no fueron divididos, y en su muerte no fueron separados!"
}
]





































































;

// ========== ANTIGUO TESTAMENTO (22) ==========
// ========== NUEVO TESTAMENTO (22) ==========
// ========== LIBRO DE MORMÓN (26) ==========
// ========== DOCTRINA Y CONVENIOS (25) ==========


// RESUMEN:
// Antiguo Testamento: 22 escrituras
// Nuevo Testamento: 22 escrituras
// Libro de Mormón: 26 escrituras
// Doctrina y Convenios: 25 escrituras
// TOTAL: 95 escrituras

export const seedScriptures = async () => {
  try {
    const scriptureRepository = getRepository(Scripture);

    // 🔹 Vaciar tabla y reiniciar IDs
    await scriptureRepository.query(
      "TRUNCATE TABLE scripture RESTART IDENTITY CASCADE;"
    );

    // 🔹 Insertar datos frescos
    await scriptureRepository.save(scriptureData);

    console.log("✅ Escrituras reiniciadas e insertadas en la base de datos");
  } catch (error) {
    console.error("❌ Error insertando escrituras:", error);
  }
};