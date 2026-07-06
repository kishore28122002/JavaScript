
// Jump Statements

// continue Keyword To Skip The Element

// break Keyword To Stop The Program

let colors = ["red", "blue", "green", "yellow", "pink", "orange","yellogreen","cyan"];

for (let i = 0; i < colors.length; i++) {

    if (colors[i] == colors[2]) {
        continue;
    }

    else if (colors[i] == colors[6]) {
        break;
    }

    console.log(colors[i]);

}

