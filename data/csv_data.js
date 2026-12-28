/* ==========================================================================
   FAOSTAT CSV DATA ENGINE (Palm Oil 2023, Cocoa Beans 2024, Hazelnuts 2024)
   - Attempts live fetch() of ./data/*.csv first (works on HTTP servers)
   - Falls back automatically to embedded identical CSV strings when opened
     directly via file:// so offline school presentations never fail.
   ========================================================================== */

window.NUTELLA_CSV_FALLBACK = {
  palmOil: `Code Domaine,Domaine,Code zone (M49),Zone,Code Élément,Élément,Code Produit (FAO),Produit,Code année,Année,Unité,Valeur,Symbole,Description du Symbole,Note
"QCL","Cultures et produits animaux","024","Angola","5510","Production","257","Huile de palme","2023","2023","tonnes","64000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","204","Bénin","5510","Production","257","Huile de palme","2023","2023","tonnes","100000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","076","Brésil","5510","Production","257","Huile de palme","2023","2023","tonnes","637353","A","Valeur officielle",""
"QCL","Cultures et produits animaux","096","Brunéi Darussalam","5510","Production","257","Huile de palme","2023","2023","tonnes","0","A","Valeur officielle",""
"QCL","Cultures et produits animaux","108","Burundi","5510","Production","257","Huile de palme","2023","2023","tonnes","16977.96","I","Valeur imputée par une agence réceptrice",""
"QCL","Cultures et produits animaux","116","Cambodge","5510","Production","257","Huile de palme","2023","2023","tonnes","100000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","120","Cameroun","5510","Production","257","Huile de palme","2023","2023","tonnes","320000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","159","Chine","5510","Production","257","Huile de palme","2023","2023","tonnes","112877.48","E","Valeur estimée",""
"QCL","Cultures et produits animaux","156","Chine, continentale","5510","Production","257","Huile de palme","2023","2023","tonnes","112877.48","I","Valeur imputée par une agence réceptrice",""
"QCL","Cultures et produits animaux","170","Colombie","5510","Production","257","Huile de palme","2023","2023","tonnes","1841880.29","A","Valeur officielle",""
"QCL","Cultures et produits animaux","178","Congo","5510","Production","257","Huile de palme","2023","2023","tonnes","27616","I","Valeur imputée par une agence réceptrice",""
"QCL","Cultures et produits animaux","188","Costa Rica","5510","Production","257","Huile de palme","2023","2023","tonnes","280463.31","A","Valeur officielle",""
"QCL","Cultures et produits animaux","384","Côte d'Ivoire","5510","Production","257","Huile de palme","2023","2023","tonnes","562465","A","Valeur officielle",""
"QCL","Cultures et produits animaux","218","Équateur","5510","Production","257","Huile de palme","2023","2023","tonnes","494674","A","Valeur officielle",""
"QCL","Cultures et produits animaux","266","Gabon","5510","Production","257","Huile de palme","2023","2023","tonnes","146800","A","Valeur officielle",""
"QCL","Cultures et produits animaux","270","Gambie","5510","Production","257","Huile de palme","2023","2023","tonnes","4161.94","I","Valeur imputée par une agence réceptrice",""
"QCL","Cultures et produits animaux","288","Ghana","5510","Production","257","Huile de palme","2023","2023","tonnes","300000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","320","Guatemala","5510","Production","257","Huile de palme","2023","2023","tonnes","933926","A","Valeur officielle",""
"QCL","Cultures et produits animaux","F90","Guinée","5510","Production","257","Huile de palme","2023","2023","tonnes","50000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","226","Guinée équatoriale","5510","Production","257","Huile de palme","2023","2023","tonnes","5300","E","Valeur estimée",""
"QCL","Cultures et produits animaux","624","Guinée-Bissau","5510","Production","257","Huile de palme","2023","2023","tonnes","5948.56","I","Valeur imputée par une agence réceptrice",""
"QCL","Cultures et produits animaux","F95","Honduras","5510","Production","257","Huile de palme","2023","2023","tonnes","655000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","090","Îles Salomon","5510","Production","257","Huile de palme","2023","2023","tonnes","31000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","360","Indonésie","5510","Production","257","Huile de palme","2023","2023","tonnes","47084299","A","Valeur officielle",""
"QCL","Cultures et produits animaux","388","Jamaïque","5510","Production","257","Huile de palme","2023","2023","tonnes","6500","A","Valeur officielle",""
"QCL","Cultures et produits animaux","392","Japon","5510","Production","257","Huile de palme","2023","2023","tonnes","0","A","Valeur officielle",""
"QCL","Cultures et produits animaux","430","Libéria","5510","Production","257","Huile de palme","2023","2023","tonnes","45000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","450","Madagascar","5510","Production","257","Huile de palme","2023","2023","tonnes","4076.22","I","Valeur imputée par une agence réceptrice",""
"QCL","Cultures et produits animaux","458","Malaisie","5510","Production","257","Huile de palme","2023","2023","tonnes","18551950","A","Valeur officielle",""
"QCL","Cultures et produits animaux","484","Mexique","5510","Production","257","Huile de palme","2023","2023","tonnes","386700","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","558","Nicaragua","5510","Production","257","Huile de palme","2023","2023","tonnes","148622","A","Valeur officielle",""
"QCL","Cultures et produits animaux","566","Nigéria","5510","Production","257","Huile de palme","2023","2023","tonnes","1460000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","591","Panama","5510","Production","257","Huile de palme","2023","2023","tonnes","74000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","598","Papouasie-Nouvelle-Guinée","5510","Production","257","Huile de palme","2023","2023","tonnes","770000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","600","Paraguay","5510","Production","257","Huile de palme","2023","2023","tonnes","3810.38","I","Valeur imputée par une agence réceptrice",""
"QCL","Cultures et produits animaux","604","Pérou","5510","Production","257","Huile de palme","2023","2023","tonnes","300000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","608","Philippines","5510","Production","257","Huile de palme","2023","2023","tonnes","135200","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","140","République centrafricaine","5510","Production","257","Huile de palme","2023","2023","tonnes","629.6","I","Valeur imputée par une agence réceptrice",""
"QCL","Cultures et produits animaux","180","République démocratique du Congo","5510","Production","257","Huile de palme","2023","2023","tonnes","300000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","214","République dominicaine","5510","Production","257","Huile de palme","2023","2023","tonnes","48000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","834","République-Unie de Tanzanie","5510","Production","257","Huile de palme","2023","2023","tonnes","5615.74","I","Valeur imputée par une agence réceptrice",""
"QCL","Cultures et produits animaux","678","Sao Tomé-et-Principe","5510","Production","257","Huile de palme","2023","2023","tonnes","4870","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","686","Sénégal","5510","Production","257","Huile de palme","2023","2023","tonnes","14000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","694","Sierra Leone","5510","Production","257","Huile de palme","2023","2023","tonnes","85800","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","740","Suriname","5510","Production","257","Huile de palme","2023","2023","tonnes","136.1","I","Valeur imputée par une agence réceptrice",""
"QCL","Cultures et produits animaux","764","Thaïlande","5510","Production","257","Huile de palme","2023","2023","tonnes","3323200","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","768","Togo","5510","Production","257","Huile de palme","2023","2023","tonnes","21000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","804","Ukraine","5510","Production","257","Huile de palme","2023","2023","tonnes","0","E","Valeur estimée",""
"QCL","Cultures et produits animaux","862","Venezuela (République bolivarienne du)","5510","Production","257","Huile de palme","2023","2023","tonnes","103346","A","Valeur officielle",""`,

  cocoa: `Code Domaine,Domaine,Code zone (M49),Zone,Code Élément,Élément,Code Produit (FAO),Produit,Code année,Année,Unité,Valeur,Symbole,Description du Symbole,Note
"QCL","Cultures et produits animaux","024","Angola","5510","Production","661","Cacao, fèves","2024","2024","tonnes","464.93","E","Valeur estimée",""
"QCL","Cultures et produits animaux","084","Belize","5510","Production","661","Cacao, fèves","2024","2024","tonnes","225","A","Valeur officielle",""
"QCL","Cultures et produits animaux","204","Bénin","5510","Production","661","Cacao, fèves","2024","2024","tonnes","","M","Valeur manquante; les données ne peuvent exister",""
"QCL","Cultures et produits animaux","068","Bolivie (État plurinational de)","5510","Production","661","Cacao, fèves","2024","2024","tonnes","5825.18","A","Valeur officielle",""
"QCL","Cultures et produits animaux","076","Brésil","5510","Production","661","Cacao, fèves","2024","2024","tonnes","297509","A","Valeur officielle",""
"QCL","Cultures et produits animaux","120","Cameroun","5510","Production","661","Cacao, fèves","2024","2024","tonnes","320000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","170","Colombie","5510","Production","661","Cacao, fèves","2024","2024","tonnes","67678","A","Valeur officielle",""
"QCL","Cultures et produits animaux","174","Comores","5510","Production","661","Cacao, fèves","2024","2024","tonnes","43.68","E","Valeur estimée",""
"QCL","Cultures et produits animaux","178","Congo","5510","Production","661","Cacao, fèves","2024","2024","tonnes","15000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","188","Costa Rica","5510","Production","661","Cacao, fèves","2024","2024","tonnes","1000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","384","Côte d'Ivoire","5510","Production","661","Cacao, fèves","2024","2024","tonnes","1890442","A","Valeur officielle",""
"QCL","Cultures et produits animaux","192","Cuba","5510","Production","661","Cacao, fèves","2024","2024","tonnes","1463.13","I","Valeur imputée par une agence réceptrice",""
"QCL","Cultures et produits animaux","212","Dominique","5510","Production","661","Cacao, fèves","2024","2024","tonnes","1000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","222","El Salvador","5510","Production","661","Cacao, fèves","2024","2024","tonnes","370.06","E","Valeur estimée",""
"QCL","Cultures et produits animaux","218","Équateur","5510","Production","661","Cacao, fèves","2024","2024","tonnes","403698.83","A","Valeur officielle",""
"QCL","Cultures et produits animaux","242","Fidji","5510","Production","661","Cacao, fèves","2024","2024","tonnes","215.9","A","Valeur officielle",""
"QCL","Cultures et produits animaux","266","Gabon","5510","Production","661","Cacao, fèves","2024","2024","tonnes","100","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","288","Ghana","5510","Production","661","Cacao, fèves","2024","2024","tonnes","530000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","308","Grenade","5510","Production","661","Cacao, fèves","2024","2024","tonnes","203","A","Valeur officielle",""
"QCL","Cultures et produits animaux","320","Guatemala","5510","Production","661","Cacao, fèves","2024","2024","tonnes","11700.7","E","Valeur estimée",""
"QCL","Cultures et produits animaux","F90","Guinée","5510","Production","661","Cacao, fèves","2024","2024","tonnes","24221.57","I","Valeur imputée par une agence réceptrice",""
"QCL","Cultures et produits animaux","226","Guinée équatoriale","5510","Production","661","Cacao, fèves","2024","2024","tonnes","600","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","F91","Guyana","5510","Production","661","Cacao, fèves","2024","2024","tonnes","487.74","E","Valeur estimée",""
"QCL","Cultures et produits animaux","F93","Haïti","5510","Production","661","Cacao, fèves","2024","2024","tonnes","3000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","F95","Honduras","5510","Production","661","Cacao, fèves","2024","2024","tonnes","2000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","090","Îles Salomon","5510","Production","661","Cacao, fèves","2024","2024","tonnes","4200","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","356","Inde","5510","Production","661","Cacao, fèves","2024","2024","tonnes","30388","A","Valeur officielle",""
"QCL","Cultures et produits animaux","360","Indonésie","5510","Production","661","Cacao, fèves","2024","2024","tonnes","632702","A","Valeur officielle",""
"QCL","Cultures et produits animaux","388","Jamaïque","5510","Production","661","Cacao, fèves","2024","2024","tonnes","201","A","Valeur officielle",""
"QCL","Cultures et produits animaux","430","Libéria","5510","Production","661","Cacao, fèves","2024","2024","tonnes","30000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","450","Madagascar","5510","Production","661","Cacao, fèves","2024","2024","tonnes","21000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","458","Malaisie","5510","Production","661","Cacao, fèves","2024","2024","tonnes","445","A","Valeur officielle",""
"QCL","Cultures et produits animaux","484","Mexique","5510","Production","661","Cacao, fèves","2024","2024","tonnes","28447.64","A","Valeur officielle",""
"QCL","Cultures et produits animaux","583","Micronésie (États fédérés de)","5510","Production","661","Cacao, fèves","2024","2024","tonnes","31.08","I","Valeur imputée par une agence réceptrice",""
"QCL","Cultures et produits animaux","566","Nigéria","5510","Production","661","Cacao, fèves","2024","2024","tonnes","350000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","800","Ouganda","5510","Production","661","Cacao, fèves","2024","2024","tonnes","55000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","591","Panama","5510","Production","661","Cacao, fèves","2024","2024","tonnes","291","A","Valeur officielle",""
"QCL","Cultures et produits animaux","598","Papouasie-Nouvelle-Guinée","5510","Production","661","Cacao, fèves","2024","2024","tonnes","45000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","604","Pérou","5510","Production","661","Cacao, fèves","2024","2024","tonnes","157252.5","A","Valeur officielle",""
"QCL","Cultures et produits animaux","608","Philippines","5510","Production","661","Cacao, fèves","2024","2024","tonnes","10843.53","A","Valeur officielle",""
"QCL","Cultures et produits animaux","140","République centrafricaine","5510","Production","661","Cacao, fèves","2024","2024","tonnes","135.72","E","Valeur estimée",""
"QCL","Cultures et produits animaux","180","République démocratique du Congo","5510","Production","661","Cacao, fèves","2024","2024","tonnes","50000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","214","République dominicaine","5510","Production","661","Cacao, fèves","2024","2024","tonnes","57461","A","Valeur officielle",""
"QCL","Cultures et produits animaux","834","République-Unie de Tanzanie","5510","Production","661","Cacao, fèves","2024","2024","tonnes","15000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","662","Sainte-Lucie","5510","Production","661","Cacao, fèves","2024","2024","tonnes","16.6","I","Valeur imputée par une agence réceptrice",""
"QCL","Cultures et produits animaux","670","Saint-Vincent-et-les Grenadines","5510","Production","661","Cacao, fèves","2024","2024","tonnes","230.92","I","Valeur imputée par une agence réceptrice",""
"QCL","Cultures et produits animaux","882","Samoa","5510","Production","661","Cacao, fèves","2024","2024","tonnes","482.72","I","Valeur imputée par une agence réceptrice",""
"QCL","Cultures et produits animaux","678","Sao Tomé-et-Principe","5510","Production","661","Cacao, fèves","2024","2024","tonnes","4000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","694","Sierra Leone","5510","Production","661","Cacao, fèves","2024","2024","tonnes","93749.6","A","Valeur officielle",""
"QCL","Cultures et produits animaux","144","Sri Lanka","5510","Production","661","Cacao, fèves","2024","2024","tonnes","1150","A","Valeur officielle",""
"QCL","Cultures et produits animaux","740","Suriname","5510","Production","661","Cacao, fèves","2024","2024","tonnes","4.59","E","Valeur estimée",""
"QCL","Cultures et produits animaux","764","Thaïlande","5510","Production","661","Cacao, fèves","2024","2024","tonnes","122.6","E","Valeur estimée",""
"QCL","Cultures et produits animaux","626","Timor-Leste","5510","Production","661","Cacao, fèves","2024","2024","tonnes","177.11","E","Valeur estimée",""
"QCL","Cultures et produits animaux","768","Togo","5510","Production","661","Cacao, fèves","2024","2024","tonnes","25000","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","776","Tonga","5510","Production","661","Cacao, fèves","2024","2024","tonnes","","M","Valeur manquante; les données ne peuvent exister",""
"QCL","Cultures et produits animaux","780","Trinité-et-Tobago","5510","Production","661","Cacao, fèves","2024","2024","tonnes","231","A","Valeur officielle",""
"QCL","Cultures et produits animaux","548","Vanuatu","5510","Production","661","Cacao, fèves","2024","2024","tonnes","1500","X","Valeur de source externe","Chiffre non officiel"
"QCL","Cultures et produits animaux","862","Venezuela (République bolivarienne du)","5510","Production","661","Cacao, fèves","2024","2024","tonnes","29383.27","I","Valeur imputée par une agence réceptrice",""
"QCL","Cultures et produits animaux","704","Viet Nam","5510","Production","661","Cacao, fèves","2024","2024","tonnes","1500","X","Valeur de source externe","Chiffre non officiel"`,

  hazelnuts: `Code Domaine,Domaine,Code zone (M49),Zone,Code Élément,Élément,Code Produit (FAO),Produit,Code année,Année,Unité,Valeur,Symbole,Description du Symbole,Note
"QCL","Cultures et produits animaux","051","Arménie","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","407.9","A","Valeur officielle",""
"QCL","Cultures et produits animaux","036","Australie","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","1360","A","Valeur officielle",""
"QCL","Cultures et produits animaux","031","Azerbaïdjan","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","75697.94","I","Valeur imputée par une agence réceptrice",""
"QCL","Cultures et produits animaux","112","Bélarus","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","1237.88","E","Valeur estimée",""
"QCL","Cultures et produits animaux","064","Bhoutan","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","32.93","A","Valeur officielle",""
"QCL","Cultures et produits animaux","100","Bulgarie","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","870","A","Valeur officielle",""
"QCL","Cultures et produits animaux","120","Cameroun","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","164.37","I","Valeur imputée par une agence réceptrice",""
"QCL","Cultures et produits animaux","152","Chili","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","73273.93","E","Valeur estimée",""
"QCL","Cultures et produits animaux","159","Chine","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","25436.82","E","Valeur estimée",""
"QCL","Cultures et produits animaux","156","Chine, continentale","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","25436.82","E","Valeur estimée",""
"QCL","Cultures et produits animaux","196","Chypre","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","20","A","Valeur officielle",""
"QCL","Cultures et produits animaux","F98","Croatie","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","3330","A","Valeur officielle",""
"QCL","Cultures et produits animaux","724","Espagne","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","3020","A","Valeur officielle",""
"QCL","Cultures et produits animaux","233","Estonie","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","0","A","Valeur officielle",""
"QCL","Cultures et produits animaux","840","États-Unis d'Amérique","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","87820","A","Valeur officielle",""
"QCL","Cultures et produits animaux","246","Finlande","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","0","A","Valeur officielle",""
"QCL","Cultures et produits animaux","250","France","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","8450","A","Valeur officielle",""
"QCL","Cultures et produits animaux","268","Géorgie","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","43600","A","Valeur officielle",""
"QCL","Cultures et produits animaux","300","Grèce","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","1770","A","Valeur officielle",""
"QCL","Cultures et produits animaux","F97","Hongrie","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","430","A","Valeur officielle",""
"QCL","Cultures et produits animaux","364","Iran (République islamique d')","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","13806.04","E","Valeur estimée",""
"QCL","Cultures et produits animaux","372","Irlande","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","0","A","Valeur officielle",""
"QCL","Cultures et produits animaux","380","Italie","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","120520","A","Valeur officielle",""
"QCL","Cultures et produits animaux","417","Kirghizistan","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","4351.41","E","Valeur estimée",""
"QCL","Cultures et produits animaux","428","Lettonie","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","0","A","Valeur officielle",""
"QCL","Cultures et produits animaux","440","Lituanie","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","320","A","Valeur officielle",""
"QCL","Cultures et produits animaux","470","Malte","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","0","A","Valeur officielle",""
"QCL","Cultures et produits animaux","496","Mongolie","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","341.69","I","Valeur imputée par une agence réceptrice",""
"QCL","Cultures et produits animaux","860","Ouzbékistan","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","3732.59","E","Valeur estimée",""
"QCL","Cultures et produits animaux","616","Pologne","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","9800","A","Valeur officielle",""
"QCL","Cultures et produits animaux","620","Portugal","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","270","A","Valeur officielle",""
"QCL","Cultures et produits animaux","498","République de Moldova","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","351.57","E","Valeur estimée",""
"QCL","Cultures et produits animaux","642","Roumanie","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","3950","A","Valeur officielle",""
"QCL","Cultures et produits animaux","688","Serbie","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","8909.8","A","Valeur officielle",""
"QCL","Cultures et produits animaux","705","Slovénie","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","310","A","Valeur officielle",""
"QCL","Cultures et produits animaux","752","Suède","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","0","A","Valeur officielle",""
"QCL","Cultures et produits animaux","762","Tadjikistan","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","993.84","I","Valeur imputée par une agence réceptrice",""
"QCL","Cultures et produits animaux","788","Tunisie","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","46.88","I","Valeur imputée par une agence réceptrice",""
"QCL","Cultures et produits animaux","792","Türkiye","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","717000","A","Valeur officielle",""
"QCL","Cultures et produits animaux","804","Ukraine","5510","Production","225","Noisettes non décortiquées","2024","2024","tonnes","500","E","Valeur estimée",""`
};

window.NUTELLA_DATA_META = {
  countryMap: {
    "Angola": { en: "Angola", region: "Africa" },
    "Arménie": { en: "Armenia", region: "Europe & Eurasia" },
    "Australie": { en: "Australia", region: "Asia-Pacific" },
    "Azerbaïdjan": { en: "Azerbaijan", region: "Europe & Eurasia" },
    "Bélarus": { en: "Belarus", region: "Europe & Eurasia" },
    "Belize": { en: "Belize", region: "Americas" },
    "Bénin": { en: "Benin", region: "Africa" },
    "Bhoutan": { en: "Bhutan", region: "Asia-Pacific" },
    "Bolivie (État plurinational de)": { en: "Bolivia", region: "Americas" },
    "Brésil": { en: "Brazil", region: "Americas" },
    "Brunéi Darussalam": { en: "Brunei", region: "Asia-Pacific" },
    "Bulgarie": { en: "Bulgaria", region: "Europe & Eurasia" },
    "Burundi": { en: "Burundi", region: "Africa" },
    "Cambodge": { en: "Cambodia", region: "Asia-Pacific" },
    "Cameroun": { en: "Cameroon", region: "Africa" },
    "Chili": { en: "Chile", region: "Americas" },
    "Chine": { en: "China", region: "Asia-Pacific" },
    "Chypre": { en: "Cyprus", region: "Europe & Eurasia" },
    "Colombie": { en: "Colombia", region: "Americas" },
    "Comores": { en: "Comoros", region: "Africa" },
    "Congo": { en: "Congo", region: "Africa" },
    "Costa Rica": { en: "Costa Rica", region: "Americas" },
    "Côte d'Ivoire": { en: "Côte d'Ivoire", region: "Africa" },
    "Croatie": { en: "Croatia", region: "Europe & Eurasia" },
    "Cuba": { en: "Cuba", region: "Americas" },
    "Dominique": { en: "Dominica", region: "Americas" },
    "El Salvador": { en: "El Salvador", region: "Americas" },
    "Équateur": { en: "Ecuador", region: "Americas" },
    "Espagne": { en: "Spain", region: "Europe & Eurasia" },
    "Estonie": { en: "Estonia", region: "Europe & Eurasia" },
    "États-Unis d'Amérique": { en: "United States", region: "Americas" },
    "Fidji": { en: "Fiji", region: "Asia-Pacific" },
    "Finlande": { en: "Finland", region: "Europe & Eurasia" },
    "France": { en: "France", region: "Europe & Eurasia" },
    "Gabon": { en: "Gabon", region: "Africa" },
    "Gambie": { en: "Gambia", region: "Africa" },
    "Géorgie": { en: "Georgia", region: "Europe & Eurasia" },
    "Ghana": { en: "Ghana", region: "Africa" },
    "Grèce": { en: "Greece", region: "Europe & Eurasia" },
    "Grenade": { en: "Grenada", region: "Americas" },
    "Guatemala": { en: "Guatemala", region: "Americas" },
    "Guinée": { en: "Guinea", region: "Africa" },
    "Guinée équatoriale": { en: "Equatorial Guinea", region: "Africa" },
    "Guinée-Bissau": { en: "Guinea-Bissau", region: "Africa" },
    "Guyana": { en: "Guyana", region: "Americas" },
    "Haïti": { en: "Haiti", region: "Americas" },
    "Honduras": { en: "Honduras", region: "Americas" },
    "Hongrie": { en: "Hungary", region: "Europe & Eurasia" },
    "Îles Salomon": { en: "Solomon Islands", region: "Asia-Pacific" },
    "Inde": { en: "India", region: "Asia-Pacific" },
    "Indonésie": { en: "Indonesia", region: "Asia-Pacific" },
    "Iran (République islamique d')": { en: "Iran", region: "Asia-Pacific" },
    "Irlande": { en: "Ireland", region: "Europe & Eurasia" },
    "Italie": { en: "Italy", region: "Europe & Eurasia" },
    "Jamaïque": { en: "Jamaica", region: "Americas" },
    "Japon": { en: "Japan", region: "Asia-Pacific" },
    "Kirghizistan": { en: "Kyrgyzstan", region: "Asia-Pacific" },
    "Lettonie": { en: "Latvia", region: "Europe & Eurasia" },
    "Libéria": { en: "Liberia", region: "Africa" },
    "Lituanie": { en: "Lithuania", region: "Europe & Eurasia" },
    "Madagascar": { en: "Madagascar", region: "Africa" },
    "Malaisie": { en: "Malaysia", region: "Asia-Pacific" },
    "Malte": { en: "Malta", region: "Europe & Eurasia" },
    "Mexique": { en: "Mexico", region: "Americas" },
    "Micronésie (États fédérés de)": { en: "Micronesia", region: "Asia-Pacific" },
    "Mongolie": { en: "Mongolia", region: "Asia-Pacific" },
    "Nicaragua": { en: "Nicaragua", region: "Americas" },
    "Nigéria": { en: "Nigeria", region: "Africa" },
    "Ouganda": { en: "Uganda", region: "Africa" },
    "Ouzbékistan": { en: "Uzbekistan", region: "Asia-Pacific" },
    "Panama": { en: "Panama", region: "Americas" },
    "Papouasie-Nouvelle-Guinée": { en: "Papua New Guinea", region: "Asia-Pacific" },
    "Paraguay": { en: "Paraguay", region: "Americas" },
    "Pérou": { en: "Peru", region: "Americas" },
    "Philippines": { en: "Philippines", region: "Asia-Pacific" },
    "Pologne": { en: "Poland", region: "Europe & Eurasia" },
    "Portugal": { en: "Portugal", region: "Europe & Eurasia" },
    "République centrafricaine": { en: "Central African Rep.", region: "Africa" },
    "République de Moldova": { en: "Moldova", region: "Europe & Eurasia" },
    "République démocratique du Congo": { en: "DR Congo", region: "Africa" },
    "République dominicaine": { en: "Dominican Rep.", region: "Americas" },
    "République-Unie de Tanzanie": { en: "Tanzania", region: "Africa" },
    "Roumanie": { en: "Romania", region: "Europe & Eurasia" },
    "Sainte-Lucie": { en: "Saint Lucia", region: "Americas" },
    "Saint-Vincent-et-les Grenadines": { en: "St. Vincent & Grenadines", region: "Americas" },
    "Samoa": { en: "Samoa", region: "Asia-Pacific" },
    "Sao Tomé-et-Principe": { en: "São Tomé & Príncipe", region: "Africa" },
    "Sénégal": { en: "Senegal", region: "Africa" },
    "Serbie": { en: "Serbia", region: "Europe & Eurasia" },
    "Sierra Leone": { en: "Sierra Leone", region: "Africa" },
    "Slovénie": { en: "Slovenia", region: "Europe & Eurasia" },
    "Sri Lanka": { en: "Sri Lanka", region: "Asia-Pacific" },
    "Suède": { en: "Sweden", region: "Europe & Eurasia" },
    "Suriname": { en: "Suriname", region: "Americas" },
    "Tadjikistan": { en: "Tajikistan", region: "Asia-Pacific" },
    "Thaïlande": { en: "Thailand", region: "Asia-Pacific" },
    "Timor-Leste": { en: "Timor-Leste", region: "Asia-Pacific" },
    "Togo": { en: "Togo", region: "Africa" },
    "Tonga": { en: "Tonga", region: "Asia-Pacific" },
    "Trinité-et-Tobago": { en: "Trinidad & Tobago", region: "Americas" },
    "Tunisie": { en: "Tunisia", region: "Africa" },
    "Türkiye": { en: "Türkiye", region: "Europe & Eurasia" },
    "Ukraine": { en: "Ukraine", region: "Europe & Eurasia" },
    "Vanuatu": { en: "Vanuatu", region: "Asia-Pacific" },
    "Venezuela (République bolivarienne du)": { en: "Venezuela", region: "Americas" },
    "Viet Nam": { en: "Viet Nam", region: "Asia-Pacific" }
  },
  symbolMap: {
    "A": "Official figure",
    "X": "External source",
    "I": "Imputed value",
    "E": "Estimated value",
    "M": "Missing"
  },
  ferreroSourcing: {
    palmOil: {
      primary: ["Malaysia", "Indonesia"],
      secondary: ["Papua New Guinea", "Brazil", "Colombia", "Guatemala", "Honduras"]
    },
    cocoa: {
      primary: ["Côte d'Ivoire", "Ghana"],
      secondary: ["Ecuador", "Nigeria", "Cameroon", "Brazil"]
    },
    hazelnuts: {
      primary: ["Türkiye", "Italy", "Chile", "United States"],
      secondary: ["Georgia", "Azerbaijan", "France"]
    }
  }
};

window.parseFAOSTATCsv = function (csvText, commodityKey) {
  const lines = csvText.replace(/^\uFEFF/, '').trim().split(/\r?\n/);
  if (lines.length < 2) return [];

  const parseLine = (line) => {
    const out = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === ',' && !inQuotes) {
        out.push(cur);
        cur = '';
      } else {
        cur += ch;
      }
    }
    out.push(cur);
    return out;
  };

  const rows = [];
  const sourcing = window.NUTELLA_DATA_META.ferreroSourcing[commodityKey];

  for (let i = 1; i < lines.length; i++) {
    const cols = parseLine(lines[i]);
    if (cols.length < 13) continue;
    const m49 = cols[2];
    const zoneFr = cols[3];
    // Exclude "Chine, continentale" (156) because FAOSTAT also lists "Chine" (159) with identical figure
    if (m49 === '156' || zoneFr === 'Chine, continentale') continue;

    const rawVal = cols[11];
    const value = rawVal === '' ? 0 : parseFloat(rawVal);
    if (Number.isNaN(value)) continue;

    const mapped = window.NUTELLA_DATA_META.countryMap[zoneFr] || { en: zoneFr, region: 'Other' };
    const country = mapped.en;
    const region = mapped.region;
    const symbol = cols[12];
    const status = window.NUTELLA_DATA_META.symbolMap[symbol] || symbol;

    let ferreroTier = 'none';
    if (sourcing.primary.includes(country)) ferreroTier = 'primary';
    else if (sourcing.secondary.includes(country)) ferreroTier = 'secondary';

    rows.push({
      m49,
      country,
      countryFr: zoneFr,
      region,
      year: cols[9],
      value,
      symbol,
      status,
      ferreroTier
    });
  }

  // Sort descending by production value
  rows.sort((a, b) => b.value - a.value);
  const total = rows.reduce((acc, r) => acc + r.value, 0);
  const activeProducers = rows.filter((r) => r.value > 0);

  rows.forEach((r, idx) => {
    r.rank = idx + 1;
    r.share = total > 0 ? (r.value / total) * 100 : 0;
  });

  return {
    key: commodityKey,
    total,
    producerCount: activeProducers.length,
    totalRows: rows.length,
    rows
  };
};

window.loadAllNutellaDatasets = async function () {
  const files = {
    palmOil: './data/palm_oil_2023.csv',
    cocoa: './data/cocoa_beans_2024.csv',
    hazelnuts: './data/hazelnuts_2024.csv'
  };

  const results = {};
  for (const [key, path] of Object.entries(files)) {
    let text = null;
    try {
      const resp = await fetch(path);
      if (resp.ok) {
        text = await resp.text();
      }
    } catch (_) {
      // Fallback to embedded identical CSV string (file:// protocol)
    }
    if (!text) text = window.NUTELLA_CSV_FALLBACK[key];
    results[key] = window.parseFAOSTATCsv(text, key);
  }
  return results;
};
