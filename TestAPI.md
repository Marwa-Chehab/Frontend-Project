# Requetes

### GET Login

await fetch("https://cawrest.ensimag.fr/whoami?_=1709719539605", {  
"headers": {  
"Content-Type": "application/x-www-form-urlencoded",  
"x-access-token": "eyJhbGciOiJIUzI1NiJ9.eyJ1c2VyIjoiY2hlaGFibSJ9.r6SVIpRkUEsG-wQ3XdhlkNMT_ETzwG7XCvHyFFxFaIg"    
},  
"method": "GET",  
"mode": "cors"  
});  

### Init Tags and Bookmarks

await fetch("https://cawrest.ensimag.fr/bmt/chehabm/reinit", {  
"headers": {
"Content-Type": "application/x-www-form-urlencoded",  
"x-access-token": "eyJhbGciOiJIUzI1NiJ9.eyJ1c2VyIjoiY2hlaGFibSJ9.r6SVIpRkUEsG-wQ3XdhlkNMT_ETzwG7XCvHyFFxFaIg"    
},  
"method": "POST",  
"mode": "cors"  
});  

### Clear Tags and Bookmarks

await fetch("https://cawrest.ensimag.fr/bmt/chehabm/clean", {  
"headers": {  
"Content-Type": "application/x-www-form-urlencoded",  
"x-access-token": "eyJhbGciOiJIUzI1NiJ9.eyJ1c2VyIjoiY2hlaGFibSJ9.r6SVIpRkUEsG-wQ3XdhlkNMT_ETzwG7XCvHyFFxFaIg"       
},  
"method": "POST",  
"mode": "cors"  
});  

### List Tags

await fetch("https://cawrest.ensimag.fr/bmt/chehabm/tags?_=1709719539606", {   
"headers": {  
"Content-Type": "application/x-www-form-urlencoded",  
"x-access-token": "eyJhbGciOiJIUzI1NiJ9.eyJ1c2VyIjoiY2hlaGFibSJ9.r6SVIpRkUEsG-wQ3XdhlkNMT_ETzwG7XCvHyFFxFaIg"     
},  
"method": "GET",  
"mode": "cors"  
});  

### Add a Tag

await fetch("https://cawrest.ensimag.fr/bmt/chehabm/tags", {   
"headers": {  
"Content-Type": "application/x-www-form-urlencoded",  
"x-access-token": "eyJhbGciOiJIUzI1NiJ9.eyJ1c2VyIjoiY2hlaGFibSJ9.r6SVIpRkUEsG-wQ3XdhlkNMT_ETzwG7XCvHyFFxFaIg"    
},  
"body": "data={ \"name\" : \"Web\" }",  
"method": "POST",  
"mode": "cors"  
});  