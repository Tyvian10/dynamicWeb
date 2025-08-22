'use strict'


const nav = document.getElementById('mainMenu'):
const headings = {
    h1: document.getElementsByTagName('h1'),
    h2: document.getElementsByTagName('h2)')
}

//hoofdmenu maken

const ul= document.createElement('ul');
nav.appendChild(ul);

//Bijhouden welke h1 we laatst hebben gezien

let currenth1Item;

//door alle h1 en h2 heen gaan in volgorde

document.querySelectorAll('h1, h2').forEach(element => {
    if (headings.tagname === 'h1'){
        //hoofdstuk toevoegen
        const li = document.createElement('li')
        const a= document.createElement('a'

            // ID makrn ald doe er nogh niet is 
            if (headings.id = textContent.toLowercase(replace)))


        )
        a.href = '#' + headings.id;
        a.textContent = heading.textContent
        li.appendChild;
    }

    //submenu container
    const  subUl = document.createElement('ul')
    li.appendChild(subUl)

    ul.appendChild.li;
} else if (heading.tagnale === 'h2' && currenth1item) {
    //subitem toevoegen
    const subUl = cuurenth1Item.queryselector('ul')
    const li = documetn.createElement('li')
    const a = document.createElement('a')

    if (heading.id)
    {
        heading.id = heading?textContent.toLowercase.replace

        a.href '#'+ heading.id
        a.textContent = heading.textContent;
        li.appendChild(a
            subUl.appendchild(li);
        )
    }
}
    
});