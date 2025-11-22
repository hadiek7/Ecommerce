function fun(image, productName, price) {
    var oldpopup= document.getElementsByClassName('popup-div')[0];
    if (oldpopup){
        oldpopup.remove();
    }

    var main = document.createElement('div');
    main.setAttribute('class', 'popup-div');
    document.getElementsByTagName('body')[0].appendChild(main)

    var pop = document.createElement('div');
    pop.setAttribute('class', 'pop-div');
    main.appendChild(pop);

    var close = document.createElement('a');
    close.setAttribute('class', 'close');
    close.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="can" viewBox="0 0 16 16">
    <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z"/>
    </svg>`;
    close.onclick = function () {
        main.remove();
    };
    pop.appendChild(close);

    var perant = document.createElement('div');
    perant.setAttribute('class', 'perant-div');
    pop.appendChild(perant);

    var one = document.createElement('div');
    one.setAttribute('class', 'one-div');
    perant.appendChild(one);

    var images = document.createElement('img');
    images.setAttribute('src', image);
    images.setAttribute('class', 'image-div');
    one.appendChild(images);

    var name = document.createElement('p');
    name.setAttribute('class', 'p-tag');
    var pname = document.createTextNode(productName);
    name.appendChild(pname);
    one.appendChild(name);

    var prices = document.createElement('p');
    prices.setAttribute('class', 'price');
    var pricesTag = document.createTextNode(price);
    prices.appendChild(pricesTag);
    one.appendChild(prices);
    
    var amound = document.createElement('div');
    amound.setAttribute('class', 'amound-div');
    one.appendChild(amound);


    var conditiy=1
    var conditiyprice= price
    var digriment = document.createElement('button');
    digriment.setAttribute('class', 'digriment');
    var digri=document.createTextNode('-');
    digriment.appendChild(digri);
    digriment.onclick =function (){
        if (conditiy>1){
            conditiy-=1
            conditiyprice-=price
            number.innerHTML=conditiy
            prices.innerHTML=conditiyprice
        }
        
    }
    amound.appendChild(digriment);

    var number=document.createElement('button');
    number.setAttribute('class','numbers');
    number.innerHTML='1'
    amound.appendChild(number);

      
    var indriment=document.createElement('button');
    indriment.setAttribute('class','indriment');
    var ingri=document.createTextNode('+');
    indriment.appendChild(ingri);
    indriment.onclick=function(){
        conditiy+=1
        conditiyprice+=price
        number.innerHTML=conditiy
        prices.innerHTML=conditiyprice
               

    }
    amound.appendChild(indriment);

    var two = document.createElement('div');
    two.setAttribute('class', 'two-div');
    perant.appendChild(two);

    var details= document.createElement('h3');
    details.setAttribute('class','details');
    var detailugall = document.createTextNode('Enter Your Details');
    details.appendChild(detailugall);
    two.appendChild(details);

    var yourname=document.createElement('input');
    yourname.setAttribute('class','yourname');
    yourname.setAttribute('placeholder',' Your Name');
    two.appendChild(yourname);

    var youraddress=document.createElement('input');
    youraddress.setAttribute('class','youraddress');
    youraddress.setAttribute('placeholder',' Address');
    two.appendChild(youraddress);

    var buy=document.createElement('button');
    buy.setAttribute('class','buy');
    var buyname=document.createTextNode('Buy');
    buy.appendChild(buyname);

       buy.onclick = function () {
        main.remove();
    };
    two.appendChild(buy);

}
