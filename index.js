import fs from 'node:fs';


//Total Fares -1.Calculate total fares;
//Average fare for ${class} -2.Calculate average fare for 1,2,3 classes of travel;
// Total quantity of survived and non survived -3.Calculate total quantity of survived and non survived passengers;
//Total quantity of survived and non survived people under 18 4.Calculate total quantity of survived and non survived men, women and children(under 18 years old);


fs.readFile('./assets/train.csv', 'utf8', (err, data) => {
    if (err) {
        console.log(err)
    }else {
        const array = data.split('\n')
        array.shift()
        let totalFares = 0;
        let survived = 0;
        let survivedUnder18 = 0;
        let nonSurvived = 0;
        let nonSurvivedUnder18 = 0;
        const regex_name=/,(?=(?:[^"]*"[^"]*")*[^"]*$)/
        for (const line of array) {
            const cells =line .split(regex_name);
            totalFares += parseFloat(cells[9])
            if (cells[1]==='1'){
                survived++
                if(parseInt(cells[5])<18)
                    survivedUnder18++
            }else{
                nonSurvived++
                if(parseInt(cells[5])<18)
                    nonSurvivedUnder18++
            }
        }
        console.log(`Total Fare :${totalFares.toFixed(2)}`)
        console.log(`Average Fare for 1st class :${averageFare(array,regex_name,'1').toFixed(2)}`)
        console.log(`Average Fare for 2nd class :${averageFare(array,regex_name,'2').toFixed(2)}`)
        console.log(`Average Fare for 3rd class :${averageFare(array,regex_name,'3').toFixed(2)}`)
        console.log(`Total Quantity of Survived :${survived}`)
        console.log(`Total Quantity of Non Survived :${nonSurvived}`)
        console.log(`Total Quantity of Survived Under 18 :${survivedUnder18}`)
        console.log(`Total Quantity of Non Survived Under 18 :${nonSurvivedUnder18}`)
    }
})

function averageFare(array,regex,data){
    let sum=0;
    let count=0;
    for (const line of array) {
        const cells =line .split(regex);
        if (cells[2]===data){
            sum+=parseFloat(cells[9])
            count++
        }
    }
    return sum/count
}


