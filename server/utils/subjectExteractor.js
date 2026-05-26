import nlp from "compromise";

const extractSubject = (text) =>{
   const doc = nlp(text);
   const people =
      doc.people().out("array");

   const organizations =
      doc.organizations().out("array");

   return (
      people[0] || organizations[0] || text

   );
}

console.log(extractSubject('Did ISRO launch humans to Mars?'))