//answer 1
function power(base, exponential){
    base = Number(base);
    exponential = Number(exponential);

    if( isNaN(exponential) || isNaN(base) ){
        return 1;
    }

    return base**exponential;
}

//answer 2
function is_leap_year(year){

    year = Number(year);
    if(isNaN(year)){
        return false;
    }

    if( year > 0 && year % 4 == 0 ){
        return true;
    }

    return false;
}

//answer 8
function km_to_meters(km){
    km = Number(km);

    if( isNaN(km) ){
        return 0;
    }

    return (km * 1000);
}

function km_to_centimeters(km){
    km = Number(km);

    if( isNaN(km) ){
        return 0;
    }

    return (km * 1000) * 100;
}

function km_to_inches(km){
    km = Number(km);

    if( isNaN(km) ){
        return 0;
    }

    return (km * 1000) * 39.3701;
}

function km_to_feet(km){
    km = Number(km);

    if( isNaN(km) ){
        return 0;
    }

    return (km * 1000) * 3.28;
}

//answer 9
function calculate_overtime(hours){
    hours = Number(hours);
    hours = Math.ceil(hours);

    if(isNaN(hours) || hours <= 0){
        return 0.0;
    }

    if(hours <= 40){
        return 0.0;
    }

    var over = hours - 40;
    return over * 12.00;
}
