/* DOWNLOADS - books and documents shown in the "Downloads" section.

   HOW TO ADD A SOFT COPY OF A BOOK
   1. Copy the PDF into  assets/books/   (short name, no spaces, e.g. rudraksha-2025.pdf)
   2. Find the book below and set   file: "assets/books/rudraksha-2025.pdf"
   3. Optional cover picture: copy a JPG (about 600 x 850 px) into assets/books/covers/
      and set   cover: "assets/books/covers/rudraksha-2025.jpg"
      (without a cover, a designed cover with the title is drawn automatically)
   4. download: true  shows a Download button;  download: false  allows reading online only.
   5. Upload/commit the folder again. Done.

   A Google Drive file also works: share it as "Anyone with the link", then set
   file: "https://drive.google.com/file/d/FILE_ID/preview"
   For a book sold by a publisher (Springer), leave file empty and keep link: (publisher page).
   Books with no file show a "Request a copy" button that opens an email to you.

   Fields: title, year, by (authors/editors), pub (publisher), lang, file, cover, download, link, note */
window.DOWNLOADS = {
 books: [
  {title:"Advances and Challenges in 3D Printed Concrete (3DPC): A Holistic Approach", year:2026, pub:"Springer · Material Horizons: From Nature to Nanomaterials", link:"https://doi.org/10.1007/978-981-95-8557-1", file:"", cover:"", download:false},
  {title:"Futuristic Trends in Structural Engineering", year:2025, pub:"Springer · Lecture Notes in Civil Engineering (StructE NatCon-2024)", file:"", cover:"", download:false},
  {title:"Rudraksha: A Guidebook for Disaster Resilient Construction for Uttarakhand (Residential Buildings)", year:2025, pub:"CSIR-Central Building Research Institute, Roorkee", file:"", cover:"", download:true},
  {title:"Glimpse of Indian Traditional Houses", year:2025, pub:"CSIR-Central Building Research Institute, Roorkee", file:"", cover:"", download:true},
  {title:"Climate Resilient Building Design Guidelines for High Altitude Regions", year:2025, pub:"CSIR-Central Building Research Institute, Roorkee", file:"", cover:"", download:true},
  {title:"Kawach-1: Guidebook on Disaster Resilient Construction in Himachal Pradesh — For Common Man", year:2024, pub:"HP State Disaster Management Authority, Shimla", file:"", cover:"", download:true},
  {title:"Kawach-2: Guidebook on Disaster Resilient Construction in Himachal Pradesh — For Professionals", year:2024, pub:"HP State Disaster Management Authority, Shimla", file:"", cover:"", download:true},
  {title:"Simplified Guidelines for Earthquake Safety of Buildings from National Building Code of India 2016 (Hindi)", year:2023, lang:"हिन्दी", pub:"HP State Disaster Management Authority, Shimla", file:"", cover:"", download:true},
  {title:"Simplified Guidelines for Earthquake Safety of Buildings from National Building Code of India 2016", year:2021, pub:"National Disaster Management Authority, MHA, Govt. of India", file:"", cover:"", download:true},
  {title:"CSIR-CBRI – BMTPC Construction Technology Compendium for Urban Housing", year:2021, pub:"Ministry of Housing & Urban Affairs, Govt. of India", file:"", cover:"", download:true},
  {title:"Confined Masonry: Concepts, Experimental Evaluation & Retrofit, Structural Analysis & Design", year:2018, by:"Ajay Chourasia", note:"Reprinted 2019", pub:"CSIR-Central Building Research Institute, Roorkee", file:"", cover:"", download:true},
  {title:"Structural Designs & Detailing for Confined Masonry EWS Houses", year:2018, by:"Ajay Chourasia", pub:"CSIR-Central Building Research Institute, Roorkee", file:"", cover:"", download:true},
  {title:"Pahal: Prakriti Hunar Lokvidya – A Compendium of Rural Housing Typologies", year:2017, pub:"Ministry of Rural Development, Govt. of India", file:"", cover:"", download:true},
  {title:"Design Guidelines for Confined Masonry Buildings", year:2017, by:"Ajay Chourasia", pub:"CSIR-Central Building Research Institute, Roorkee", file:"", cover:"", download:true},
  {title:"Role of Infrastructure for Sustainable Development (edited volume)", year:2012, by:"M. Parida, Ajay Chourasia, S.K. Singh", pub:"The Institution of Engineers (India), Roorkee", file:"", cover:"", download:true},
  {title:"Earthquake Resistant Design & Construction Practices", year:2010, by:"Ajay Chourasia, S.K. Singh, S.K. Bhattacharyya", pub:"CSIR-CBRI, Roorkee", file:"", cover:"", download:true},
  {title:"Seismic Resistant Design & Rehabilitation of Structures", year:2008, by:"Ajay Chourasia, S.K. Singh", pub:"The Institution of Engineers (India), Roorkee", file:"", cover:"", download:true},
  {title:"Earthquake Resistant Design & Construction", year:2004, by:"S.K. Agrawal, Ajay Chourasia, P. Agarwal", note:"2nd edition 2005", pub:"CSIR-CBRI, Roorkee", file:"", cover:"", download:true}
 ],
 documents: [
  {title:"Brief CV", year:2026, pub:"Two-page profile", file:"assets/cv/brief-cv.pdf", cover:"", download:true},
  {title:"Detailed CV", year:2026, pub:"Full record of research, projects, publications and honours", file:"assets/cv/detailed-cv.pdf", cover:"", download:true}
 ]
};
