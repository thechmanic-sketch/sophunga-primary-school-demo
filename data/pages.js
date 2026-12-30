/* The full menu and the text behind every item. Facts come from private/research/research.json; sample details say so.
   Each entry: [address, menu name, text, optional list, optional button]. Lists of pairs become a table. */
var MENU = [
  ["Our school", [
    ["welcome","Welcome","Welcome to Sophunga Primary School, led by Miss N.G. Majola.\n\nWe are a no-fee public school in Phola Mission, Inanda, for children from Grade R to Grade 7. Our motto is Arise and Shine, and our badge shows the sun coming up over an open book.\n\nCome and see us. The best way to know a school is to walk through it on an ordinary morning.",null,"visit"],
    ["vision","Vision and values","We want a safe, supportive and inclusive school that gives every child a strong start.",["Respect","Equality","Inclusivity","Ubuntu"]],
    ["history","Our story","Sophunga serves the families of Phola Mission and Inanda. We are confirming our early history and founding year, and will add them here.",[["April 2017","The library opens with The LEARN Project"],["November 2022","The library is made new again"],["September 2026","Grade 7 market day"],["October 2026","Sports day at Imvaba Sport Ground"],["November 2026","First place in the SAAMBR debate and spelling bee"]]],
    ["staff","Our staff","Miss N.G. Majola is our principal. More names will be added as the school confirms them.","staff"],
    ["governing-body","Governing body","Parents, teachers and staff are elected to the School Governing Body. It helps to look after the budget, the policies and the buildings. The members’ names will be added when the school confirms them."],
    ["facilities","Facilities","Classrooms, a library and room to play, all on Masinga Avenue.",["Long blue classroom blocks with a covered veranda","A library opened with The LEARN Project","A hall for meetings and awards","A wooden playground with slides, bridges and climbing frames"]],
    ["tour","Visit the school","Visits are by appointment. Tell us when suits you and the office will phone to confirm.",null,"visit"]
  ]],
  ["Learning", [
    ["grade-r","Grade R","Children play, sing, count and listen to stories. They learn to share a table, and at the end of the year they graduate in gowns.",null,"enquire"],
    ["junior","Grades 1 to 3","Reading, writing and number sense come first. Learners visit the library and go out to reading days at Durban Preparatory High School."],
    ["senior","Grades 4 to 7","Learners take on projects, debates and outings. Grade 7 runs its own stalls on market day and says goodbye to the school at a farewell."],
    ["subjects","Subjects","Ask the office for the list of subjects in each grade."],
    ["support","Learning support","If your child is finding something hard, speak to the class teacher first. Together you can plan what will help."],
    ["media-centre","Library","Our library opened in April 2017 with The LEARN Project, and was made new again in November 2022. Classes come here to read, listen and choose books."],
    ["reports","Reports","Reports come out at the end of each term. In this demonstration, sample marks and attendance are in the parent portal.",null,"portal"]
  ]],
  ["Sport", [
    ["athletics","Athletics and houses","Every learner belongs to a house. On sports day the four houses run, jump and cheer against each other.",[["Tigers","Yellow"],["Zebras","Black and white"],["Lions","Red"],["Cheetahs","Blue"]]],
    ["soccer","Soccer","We have boys’ and girls’ teams. In 2026 our soccer players represented the circuit."],
    ["netball","Netball","Our netball players train and play against other schools in the area. Ask the office about joining."],
    ["fixtures","Fixtures","Sample fixtures. Real ones will show here.",[["Soccer","Saturday 6 February"],["Sports day","Wednesday 17 February"],["Netball","Saturday 20 February"]]]
  ]],
  ["School life", [
    ["school-day","The school day","These are sample times until the school confirms them.",[["07:15","Gates open"],["07:45","Lessons start"],["14:30","Lessons end"],["15:30","Office closes"]]],
    ["clubs","Debating and clubs","Our team won first place in the SAAMBR Natural Sciences and Technology debate and spelling bee in November 2026.",["Debating","Spelling bee","Chess","Reading"]],
    ["art","Art","Learners paint, draw and make things, and their work goes up for everybody to see."],
    ["outings","Outings","Some lessons need a bus ride.",["uShaka Sea World","Durban Natural Science Museum","PheZulu Safari Park","Flag Animal Farm"]],
    ["leadership","Awards","We celebrate good work, good sport and good character. The 2026 awards were held at Ithwelenye Community Hall in October."],
    ["outreach","Friends of the school","Partners help our learners with books, uniforms, food and toys.",["The LEARN Project","Durban Preparatory High School","SANTACO KZN","UCCSA Inanda","Lungisani Indlela"]]
  ]],
  ["Admissions", [
    ["apply","How to apply","Send the enquiry form and the office will phone you. An enquiry does not guarantee a place.",["Send the enquiry form","Visit the school","Hand in your documents","Hear from the school"],"enquire"],
    ["documents","Documents you need","Bring copies, and the originals so that we can check them.","documents","enquire"],
    ["fees","School fees","Sophunga is a no-fee school. Parents do not pay school fees. You only pay for extras such as uniform and outings."],
    ["open-days","Open days","The date below is a sample. You can also ask for a visit on another day.",[["Open day","Friday 12 March 2027"]],"visit"]
  ]],
  ["Parents", [
    ["term-dates","Dates and events","Every date in one place. These are samples until the school sends its calendar.","dates"],
    ["notices","Notices","The latest from the school office.","notices"],
    ["uniform","Uniform","Navy and sky blue. In summer, learners wear a sky blue golf shirt with navy shorts or a skirt. There is also a navy tunic, a navy jersey, a blue shirt with a striped tie, and a tracksuit.",null,"store"],
    ["absence","Report an absence","Tell us if your child will be away.",null,"absence"],
    ["policies","Policies","Ask the office for the full documents.","policies"],
    ["payments","Payments","See uniform and event tickets in the store. This demonstration takes no payments.",null,"store"]
  ]],
  ["Community", [
    ["alumni","Past learners","Were you here? Tell us what you are doing now, and come back to read to a class."],
    ["giving","Support the school","Books, uniforms and time all help. Speak to the office about what is needed most.",null,"store"],
    ["gallery","Gallery","Everyday school, in pictures.","gallery"]
  ]]
];
