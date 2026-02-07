const form = document.getElementById("contact-form");


form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const question = document.getElementById("question").value.trim();
    const agree = document.getElementById("agree").checked;

    if(!name || !phone || !question){
        alert("Please fill in all the fields!");
        return;
    }
    const phonePattern = /^\+?\d{10,15}$/;
    if(!phonePattern.test(phone)){
      alert("Please enter valid phone number!");
      return;
    }
    if(!agree){
     alert("Ypu must agree to the Privacy Policy!");
      return;
    }

    const data = { name, phone, question};

    try{
        const respone = await fetch("https://formspree.io/f/movkbozv", {
            method : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
          });

          if(respone.ok){
           alert("Thank you. We will contact with you in 10 minutes!"); 
            form.reset();
          } else{
           alert("Error. Try again!");
          }
    } catch( error){
        alert("Error. Try later again!");
        console.error(error);
    }
});