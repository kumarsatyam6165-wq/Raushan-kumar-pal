let sentence ="counting words , replacing a word checking substrings presence javascript code"
count = 1;
for (let i = 0; i < sentence.length; i++){
    if (sentence[i] == ' ') {
        count++
    }
} console.log(count);



sent = "one one was a race horse, two one was one too.";
s = sen.replaceAll('one', 'Two');
console.log(s);


q = "one was  horse,  one too.";
a = q.includes("horse");
console.log(a);