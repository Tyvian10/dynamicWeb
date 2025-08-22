class Voertuig {
    constructor(merk, model, jaar, verhuurprijs, beschikbaar){
        this.merk = merk
        this.model = model
        this.jaar = jaar
        this.verhuurprijs = verhuurprijs
        this.beschikbaar = true
    }
}


class auto extends Voertuig {
    constructor(merk, model, jaar, verhuurprijs, aantalDeuren, brandstofType, beschikbaar = true)
{super(merk, model, jaar, verhuurprijs)
    this.aantalDeuren = aantalDeuren 
    this.brandstofType = brandstofType

}

}

class motor extends Voertuig{
    constructor(merk, model, jaar, verhuurprijs, beschikbaar, motorType, cilinderInhoud){
    super(merk, model, jaar, verhuurprijs, beschikbaar)
    this.cilinderInhoud = cilinderInhoud
    this.motorType = motorType
}

}

//methodes

function maakFalse(){
return false;
}

verhuur()
beschikbaar = maakFalse()
console.log("Dit voertuig is verhuurd")








