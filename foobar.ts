

function fooBar(min: number, max: number): void {
    for (let i = min; i <= max; i++) {
        let output = '';
        if (i % 3 === 0) output += 'Foo';
        if (i % 5 === 0) output += 'Bar';

        console.log(output || i);
    }

}


fooBar(1, 100);