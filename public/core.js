(function (root, factory) { if (typeof module === 'object')
    module.exports = factory();
else
    root.KV = factory(); })(this, function () {
    const customers = [{ id: 'ramesh', name: 'Ramesh', hi: 'रमेश', te: 'రమేష్', ta: 'ரமேஷ்', phone: '' }, { id: 'rakesh', name: 'Rakesh', hi: 'राकेश', te: 'రాకేష్', ta: 'ராகேஷ்', phone: '' }, { id: 'lakshmi', name: 'Lakshmi', hi: 'लक्ष्मी', te: 'లక్ష్మి', ta: 'லட்சுமி', phone: '' }];
    const day = (d = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(d));
    const seed = () => [{ id: 'seed1', customer: 'ramesh', item: 'Groceries', quantity: '', amount: 1250, type: 'credit', date: new Date(Date.now() - 86400000 * 2).toISOString() }, { id: 'seed2', customer: 'rakesh', item: 'Groceries', quantity: '', amount: 780, type: 'credit', date: new Date(Date.now() - 86400000).toISOString() }, { id: 'seed3', customer: 'lakshmi', item: 'Groceries', quantity: '', amount: 420, type: 'credit', date: new Date(Date.now() - 86400000).toISOString() }, { id: 'seed4', customer: 'lakshmi', item: 'Oil', quantity: '1 L', amount: 180, type: 'cash', date: new Date().toISOString() }];
    const balance = (rows, id) => rows.filter(r => r.customer === id).reduce((s, r) => s + (r.type === 'credit' ? Math.round(r.amount * 100) : r.type === 'repayment' ? -Math.round(r.amount * 100) : 0), 0) / 100;
    const summary = rows => { let t = rows.filter(r => day(r.date) === day()); const sum = a => a.reduce((s, r) => s + Math.round(r.amount * 100), 0) / 100; return { sales: sum(t.filter(r => r.type !== 'repayment')), cash: sum(t.filter(r => r.type !== 'credit')), credit: sum(t.filter(r => r.type === 'credit')), pending: customers.reduce((s, c) => s + Math.max(0, balance(rows, c.id)), 0), count: t.length }; };
    function norm(s) { return String(s || '').toLowerCase().replace(/[०-९౦-౯௦-௯]/g, c => { let n = c.charCodeAt(0); return String(n - (n >= 0xc66 ? 0xc66 : n >= 0xbe6 ? 0xbe6 : 0x966)); }).trim(); }
    function detect(s, f = 'en') { return /[\u0c00-\u0c7f]|\b(rendu|vandalu|entha|baaki undi|ivvu|avunu|ledu)\b/i.test(s) ? 'te' : /[\u0b80-\u0bff]|\b(irunooru|irandu|evvalavu|aama|illai|kadan)\b/i.test(s) ? 'ta' : /[\u0900-\u097f]|\b(udhaar|udhar|chawal|haan|nahin|hisaab|bhejo|kitna|sau)\b/i.test(s) ? 'hi' : /\b(credit|cash|repayment|repay|paid|balance|summary|today|reminder|rupees?|how much|owes|outstanding|bought|purchase|send|yes|no)\b/i.test(s) ? 'en' : f; }
    const aliases = { ramesh: ['ramesh', 'रमेश', 'రమేష్', 'ரமேஷ்'], rakesh: ['rakesh', 'राकेश', 'రాకేష్', 'ராகேஷ்'], lakshmi: ['lakshmi', 'laxmi', 'लक्ष्मी', 'లక్ష్మి', 'லட்சுமி'] };
    function names(s) { s = norm(s); return customers.filter(c => aliases[c.id].some(a => s.includes(a))); }
    const englishSmall = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90 };
    const englishWord = '(?:' + Object.keys(englishSmall).join('|') + '|hundred|thousand|lakh|million)';
    const englishPhrase = new RegExp('\\b' + englishWord + '(?:(?:[ -]+| +and +)' + englishWord + ')*\\b', 'gi');
    function englishNumbers(text) {
        return text.replace(englishPhrase, phrase => {
            let total = 0, group = 0, previous = null;
            for (const word of phrase.toLowerCase().split(/[ -]+/).filter(w => w !== 'and')) {
                if (word in englishSmall) {
                    const value = englishSmall[word];
                    // Do not silently combine separate spoken figures such as "two three".
                    if (previous !== null && (previous < 20 || value >= 10)) return phrase;
                    group += value; previous = value;
                } else if (word === 'hundred') {
                    if (group < 1 || group > 9) return phrase;
                    group *= 100; previous = null;
                } else {
                    const scale = { thousand: 1000, lakh: 100000, million: 1000000 }[word];
                    if (!group) return phrase;
                    total += group * scale; group = 0; previous = null;
                }
            }
            return String(total + group);
        });
    }
    function numbers(s) { let n = englishNumbers(norm(s)); let patterns = [[/\b(five thousand|paanch hazaar|panch hazar|aidu velu|ainthu aayiram)\b|पाँच हजार|पांच हजार|ఐదు వేలు|ஐந்தாயிரம்/gu, '5000'], [/\b(two hundred|do sau|rendu vandalu|rendu vandala|irunooru|irunuru)\b|दो सौ|రెండు వందలు|இருநூறு/gu, '200'], [/\b(one hundred|ek sau|vanda|nooru)\b|एक सौ|వంద|நூறு/gu, '100'], [/\b(three hundred|teen sau|moodu vandalu|munnooru)\b|तीन सौ|మూడు వందలు|முந்நூறு/gu, '300'], [/\b(five hundred|paanch sau|aidu vandalu|ainooru)\b|पांच सौ|ఐదు వందలు|ஐந்நூறு/gu, '500'], [/\b(one thousand|ek hazaar|veyi|aayiram)\b|एक हजार|వెయ్యి|ஆயிரம்/gu, '1000'], [/\b(do|rendu|irandu)\b|दो|రెండు|இரண்டு/gu, '2'], [/\b(ek|okati|ondru)\b|एक|ఒకటి|ஒன்று/gu, '1']]; for (let [p, v] of patterns)
        n = n.replace(p, v); return n.replace(/(\d),(?=\d)/g, '$1'); }
    function parse(text, lang = 'en') {
        let s = norm(text), n = numbers(s), found = names(s), customer = found.length === 1 ? found[0].id : null, language = detect(s, lang);
        let intent = /reminder|bhejo|याद दिला|रिमाइंडर|మెసేజ్|గుర్తు|நினைவூ|அனுப்பு/i.test(s) ? 'reminder' : /hisaab|hisab|summary|today total|today[’\']?s? (?:sales|accounts|totals?)|daily report|आज का|आजका|ఈ రోజు|ఈరోజు|లెక్క|இன்று|கணக்கு/i.test(s) ? 'summary' : /kitna|balance|how much|outstanding balance|does .* owe|what .* owe|baaki hai|बाकी|कितना|ఎంత|బాకీ ఎంత|evvalavu|எவ்வளவு/i.test(s) ? 'balance' : 'entry';
        let qty = n.match(/(\d+(?:\.\d+)?)\s*(kilo(?:gram)?s?|kgs?|lit(?:er|re)?s?|ltr|pieces?|packets?|किलो|लीटर|కిలో|లీటర్|கிலோ|லிட்டர்)/iu), quantity = qty ? qty[1] + ' ' + qty[2] : '';
        let other = qty ? n.replace(qty[0], ' ') : n;
        let a = other.match(/(?:₹|rs\.?\s*)(\d+(?:\.\d+)?)/i) || other.match(/(\d+(?:\.\d+)?)\s*(?:rupees?|rs\b|rupaye|रुपये|रुपए|రూపాయలు|ரூபாய்)/i);
        let all = other.match(/\d+(?:\.\d+)?/g) || [];
        let amount = /(?:^|\s|₹)-\s*\d|\b(?:minus|negative|point)\b/i.test(other) || all.length !== 1 ? null : a ? Number(a[1]) : Number(all[0]);
        let type = /repay|paid back|payment received|settled|debt payment|jama|जमा|వసూలు|திருப்பி/i.test(s) ? 'repayment' : /udhaar|udhar|credit|on account|उधार|బాకీ|అప్పు|kadan|கடன்|baaki/i.test(s) ? 'credit' : /cash|nakad|नकद|నగదు|రొక్కం|பணம்|ரொக்கம்/i.test(s) ? 'cash' : null;
        let item = /rice|chawal|चावल|బియ్యం|அரிசி/i.test(s) ? 'Rice' : /oil|tel\b|तेल|నూనె|எண்ணெய்/i.test(s) ? 'Oil' : /sugar|chini|चीनी|చక్కెర|சர்க்கரை/i.test(s) ? 'Sugar' : /milk|doodh|दूध|పాలు|பால்/i.test(s) ? 'Milk' : /atta|wheat|आटा|పిండి|மாவு/i.test(s) ? 'Flour' : '';
        return { intent, customer, item, quantity, amount, type, confidence: intent === 'entry' ? (customer && amount !== null && type?.length ? 0.88 : 0.55) : 0.88, language, transcript: text, source: 'rules' };
    }
    function validate(r) { if (!customers.some(c => c.id === r.customer))
        return 'customer'; if (!Number.isFinite(r.amount) || r.amount <= 0 || r.amount > 10000000 || Math.abs(r.amount * 100 - Math.round(r.amount * 100)) > 1e-6)
        return 'amount'; if (!['credit', 'cash', 'repayment'].includes(r.type))
        return 'type'; return null; }
    function decision(s) { s = norm(s).replace(/[.!?,।]/g, '').trim(); if (/^(yes|haan|han|ha|हाँ|हां|जी हाँ|అవును|సరే|aama|aam|ஆமாம்|ஆம்|சரி|correct|save)$/.test(s))
        return true; if (/^(no|nahin|nahi|नहीं|नही|కాదు|లేదు|illai|இல்லை|வேண்டாம்|cancel)$/.test(s))
        return false; return null; }
    function inspect(meta, rows = []) { let flags = []; let id = String(meta.transactionId || '').trim(); if (!id)
        flags.push('Transaction reference not readable');
    else if (!/^\d{12}$/.test(id))
        flags.push('Reference is not the common 12-digit UPI RRN format'); let t = Date.parse(meta.timestamp || ''); if (!Number.isFinite(t))
        flags.push('Timestamp not readable or ambiguous');
    else if (t > Date.now() + 5 * 60000)
        flags.push('Timestamp is in the future');
    else if (t < Date.now() - 24 * 3600000)
        flags.push('Payment timestamp is older than 24 hours'); if (meta.editSigns === true)
        flags.push('Possible visual editing indicators'); if (meta.success !== true)
        flags.push('Successful payment status not clearly visible'); if (rows.includes(id) && id)
        flags.push('Reference already seen in this device'); return { flags, status: flags.length ? 'caution' : 'unverified', message: flags.length ? 'Possible risk — verify in your bank or UPI app.' : 'No obvious warning signs — payment still unverified.' }; }
    return { customers, seed, day, balance, summary, detect, names, numbers, parse, validate, decision, inspect };
});
