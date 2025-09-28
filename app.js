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

//answer 3
function area_of_triangle(a, b, c){

    function calculate_s_of_triangle(side_a, side_b, side_c){
        return (side_a + side_b + side_c) / 2;
    }

    var S = calculate_s_of_triangle(a, b, c);

    return S * (S - a) * (S - b) * (S - c);
}

//answer 4
function display_subject_results(sub1, sub2, sub3){

    function calculate_average(num_of_subjects, achieved_marks){
        return (achieved_marks / num_of_subjects).toFixed(2)
    }

    function calculate_percentage(num_of_subjects, achieved_marks){
        return (( achieved_marks / (num_of_subjects * 100) ) * 100).toFixed(2);
    }

    var total = sub1 + sub2 + sub3;

    var percentage = calculate_percentage(3, total);
    var average = calculate_average(3, total);

    var template = `Marks of subject 1: ${sub1}\n`;
    template = template + `Marks of subject 2: ${sub2}\n`;
    template = template + `Marks of subject 3: ${sub3}\n`;

    template = template + `Average: ${average}\n`;
    template = template + `Percentage: ${percentage}%\n`;

    document.write(template);
}

//answer 5
function customIndexOf(word, searched_char){
    var count = 0;
    var matched = false;
    while(word[count] != undefined){

        if(word[count]?.toLowerCase() == searched_char?.toLowerCase()){
            matched = true;
            break;
        }

        count++;
    }

    if(matched){
        return count;
    }

    return -1;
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
