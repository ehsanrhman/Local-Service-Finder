

// const services = [
//     { name: "Ali Electrician", category: "Electrician", location: "Parova Adda", phone: "03497361436" },
//     { name: "Babar Plumber", category: "Plumber", location: "Naivela Adda", phone: "03111234567" },
//     { name: "Kashif Mechanic", category: "Mechanic", location: "DI Khan Adda", phone: "03211234567" },
//     { name: "Usman Electrician", category: "Electrician", location: "Parova Adda", phone: "03331234567" },
//     { name: "Khan Electrician", category: "Electrician", location: "Prova City", phone: "03441234567" }
// ];

const services = [
    { 
        name: "Ali Electrician", 
        category: "Electrician", 
        location: "Parova Adda", 
        phone: "+923497361436",
        image: "elect-1.png",
        rate:"⭐⭐⭐⭐⭐"  // electrician working
    },
    { 
        name: "Muhammad Electrician", 
        category: "Electrician", 
        location: "Parova Adda", 
        phone: "+923497361436",
        image: "elect-1.png",
        rate:"⭐"  // electrician workinga
        
    },
    { 
        name: "Babar Plumber", 
        category: "Plumber", 
        location: "Naivela Adda", 
        phone: "+923111234567",
        image: "plum.jpg"  ,
        rate:"⭐⭐⭐⭐" // plumber
    },
     { 
        name: "king Plumber", 
        category: "Plumber", 
        location: "Prova City", 
        phone: "+923111234567",
        image: "plum.jpg"  ,
        rate:"⭐⭐" // plumber
    },
    { 
        name: "shan mechanic", 
        category: "Mechanic", 
        location: "Prova City", 
        phone: "+923111234567",
        image: "plum.jpg"  ,
        rate:"⭐⭐" // plumber
    },
    { 
        name: "muhammad", 
        category: "Electrician", 
        location: "Naivela Adda", 
        phone: "+923111234567",
        image: "plum.jpg" ,
        rate:"⭐"  // plumber
    },
    { 
        name: "Kashif Mechanic", 
        category: "Mechanic", 
        location: "DI Khan Adda", 
        phone: "+923211234567",
        image: "mech.jpg" ,
        rate:"⭐⭐⭐⭐"  // car mechanic
    },
    { 
        name: "Kamran Mechanic", 
        category: "Mechanic", 
        location: "DI Khan Adda", 
        phone: "+923211234567",
        image: "mech.jpg",
        rate:"⭐⭐"   // car mechanic
    },
    {
         name: "Baloch Electrician", 
        category: "Electrician", 
        location: "Parova Adda", 
        phone: "+923497361436",
        image: "elect-2.jpg",  // electrician working
        rate:"⭐⭐⭐"

    }
    // ... add image for others too
];











function searchService() {
    const category = document.getElementById("category").value;
    const location = document.getElementById("location").value;

    if (!category || !location) {
        alert("Please select both service and area.");
        return;
    }

    // Build the same URL format as above
    const url = `results.html?category=${encodeURIComponent(category)}&location=${encodeURIComponent(location)}`;

    // Open in new tab
    window.open(URL, '_blank', 'noopener,noreferrer');
}

function searchService() {
    const category = document.getElementById("category").value;
    const location = document.getElementById("location").value;
    const resultsDiv = document.getElementById("results");

    resultsDiv.innerHTML = "";

    if (!category || !location) {
        resultsDiv.innerHTML = `<p id='results' class='p11'>Please select both service and area.</p>`;
        resultsDiv.scrollIntoView({ behavior: "smooth", block: "end" });
        return;
    }

    const filtered = services.filter(s => s.category === category && s.location === location);

    if (filtered.length === 0) {
        resultsDiv.innerHTML = `<p id='results' class='p11'>No providers found in this area yet.</p>`;
        resultsDiv.scrollIntoView({ behavior: "smooth", block: "end" });
        return;
    }


filtered.forEach(service => {
    resultsDiv.innerHTML += `
    <div class="result-card">
        <img src="${service.image || 'https://via.placeholder.com/180?text=No+Photo'}" 
             alt="${service.name} - ${service.category}" 
             class="provider-img"
             loading="lazy"
             onerror="this.src='https://via.placeholder.com/180?text=Error'; this.alt='Image not available';">
        
        <h3>${service.name}</h3>
        <p><strong>Service:</strong> ${service.category}</p>
        <p><strong>Area:</strong> ${service.location}</p>
        <p><strong>Phone:</strong> ${service.phone}</p>
        <p><strong>Rating:</strong> ${service.rate}</p>
        
        <div class="action-buttons">
            <a href="tel:${service.phone}" class="call-btn">
                <i class="fas fa-phone"></i> Call Now
            </a>
          <a href="https://wa.me/923497361436" target="_blank"
               target="_blank" rel="noopener noreferrer" 
               class="whatsapp-btn">
               <i class="fab fa-whatsapp"></i> WhatsApp
         </a>
</a>
        </div>
    </div>
    `;
});

//  <a href="https://wa.me/923497361436" target="_blank">
//               target="_blank" rel="noopener noreferrer" 
//                class="whatsapp-btn">
//                <i class="fab fa-whatsapp"></i> WhatsApp

//     filtered.forEach(service => {
//        resultsDiv.innerHTML += `
//     <div class="result-card">
//         <h3>${service.name}</h3>
//         <p><strong>Service:</strong> ${service.category}</p>
//         <p><strong>Area:</strong> ${service.location}</p>
//         <p><strong>Phone:</strong> ${service.phone}</p>
//         <div class="action-buttons">
//             <a href="tel:${service.phone}" class="call-btn">
//                 <i class="fas fa-phone"></i> Call Now
//             </a>
//             <a href="https://web.whatsapp.com/$$   {service.phone}?text=Assalam-o-Alaikum%2C%20I%20need%20   $${encodeURIComponent(service.category)}%20service%20in%20${encodeURIComponent(service.location)}" 
//                target="_blank" 
//                class="whatsapp-btn">
//                 <i class="fab fa-whatsapp"></i> WhatsApp
//             </a>
//         </div>
//     </div>
// `

//     });

    // Scroll to results
    resultsDiv.scrollIntoView({ behavior: "smooth", block: "end" });
}

function bookService(name, phone) {
    alert(`Calling ${name} → ${phone}\n(In real version this would open phone dialer or WhatsApp)`);
    // window.location.href = `tel:${phone}`;  ← uncomment for real call
}

