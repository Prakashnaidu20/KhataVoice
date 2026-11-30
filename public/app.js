'use strict';
const h = React.createElement, K = window.KV, C = K.customers, money = n => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2, minimumFractionDigits: 0 }).format(n), uid = () => crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + '-' + Math.random().toString(36).slice(2), get = (k, f) => { try {
    return JSON.parse(localStorage.getItem(k)) ?? f;
}
catch (e) {
    return f;
} }, set = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const L = { en: {"home": "Home", "ledger": "Ledger", "daily": "Daily Summary", "hero": "Speak. Keep your accounts.", "sub": "Your shop, your trust.", "mic": "Tap to speak", "listening": "Listening…", "working": "Understanding…", "stop": "Stop", "tap": "Enter without voice", "credit": "Credit", "cash": "Cash sale", "repayment": "Repayment", "customer": "Customer", "item": "Item", "qty": "Quantity", "amount": "Amount", "confirm": "Is this correct?", "yes": "Yes, save", "no": "No, correct it", "saved": "Saved to your ledger.", "missingCustomer": "Which customer?", "missingAmount": "How many rupees?", "missingType": "Credit, cash sale or repayment?", "noise": "Sorry, I could not hear that clearly. Please say it once more.", "choose": "Choose the correct customer.", "ready": "Speak to record or ask about your accounts.", "due": "Outstanding balance", "sales": "Today’s sales", "received": "Cash received", "newCredit": "Today’s credit", "pending": "Total outstanding", "recent": "Recent entries", "tools": "More tools", "fraud": "UPI screenshot check", "reminder": "Send reminder", "cancel": "Cancel", "review": "Review and confirm", "empty": "No entries", "offline": "Offline", "online": "Online", "correct": "Please say the correct details again.", "over": "Repayment cannot exceed the outstanding balance.", "send": "Open the message to send it?", "opened": "Open the message in WhatsApp and send it.", "unverified": "Check your bank or UPI app to confirm payment.", "risk": "Please be careful. There may be a problem.", "noRisk": "No obvious warning signs.", "voice": "Read aloud", "demo": "Demo phrases", "all": "All customers", "try": "Try again"}, hi: { home: 'होम', ledger: 'खाता', daily: 'आज का हिसाब', hero: 'बोलिए, हिसाब रखिए।', sub: 'आपकी दुकान, आपका भरोसा।', mic: 'बोलने के लिए दबाएँ', listening: 'सुन रहा हूँ…', working: 'समझ रहा हूँ…', stop: 'रोकें', try: 'फिर बोलें', tap: 'बिना आवाज़ एंट्री', credit: 'उधार', cash: 'नकद बिक्री', repayment: 'उधार वापस', customer: 'ग्राहक', item: 'सामान', qty: 'मात्रा', amount: 'रकम', confirm: 'क्या यह सही है?', yes: 'हाँ, सही है', no: 'नहीं, बदलें', saved: 'खाते में लिख दिया।', missingCustomer: 'किस ग्राहक का हिसाब है?', missingAmount: 'कितने रुपये?', missingType: 'उधार, नकद बिक्री या उधार वापस?', noise: 'माफ़ कीजिए, साफ़ सुनाई नहीं दिया। फिर से बोलिए।', choose: 'सही ग्राहक चुनिए।', ready: 'बोलकर हिसाब लिखें या पूछें।', due: 'बाकी', sales: 'आज की बिक्री', received: 'नकद मिला', newCredit: 'आज का उधार', pending: 'कुल बाकी', recent: 'हाल की एंट्री', tools: 'और काम', fraud: 'UPI स्क्रीनशॉट जाँच', reminder: 'याद दिलाएँ', cancel: 'रद्द करें', review: 'जाँचें और पुष्टि करें', empty: 'कोई एंट्री नहीं', offline: 'ऑफ़लाइन', online: 'ऑनलाइन', correct: 'सही जानकारी फिर से बोलिए।', over: 'बाकी रकम से ज़्यादा वापस नहीं ले सकते।', send: 'क्या संदेश भेजने के लिए खोलें?', opened: 'WhatsApp में संदेश खोलें और भेजें।', unverified: 'पैसे आए हैं या नहीं, अपना बैंक ऐप खोलकर जाँचिए।', risk: 'सावधान, कुछ गड़बड़ी हो सकती है।', noRisk: 'कोई साफ़ गड़बड़ी नहीं दिखी।', voice: 'आवाज़', demo: 'डेमो वाक्य', all: 'सभी ग्राहक' }, te: { home: 'హోమ్', ledger: 'ఖాతా', daily: 'నేటి లెక్క', hero: 'మాట్లాడండి, లెక్క రాయండి.', sub: 'మీ దుకాణం, మీ నమ్మకం.', mic: 'మాట్లాడటానికి నొక్కండి', listening: 'వింటున్నాను…', working: 'అర్థం చేసుకుంటున్నాను…', stop: 'ఆపండి', try: 'మళ్లీ చెప్పండి', tap: 'టచ్ ద్వారా నమోదు', credit: 'బాకీ', cash: 'నగదు అమ్మకం', repayment: 'బాకీ చెల్లింపు', customer: 'కస్టమర్', item: 'సరుకు', qty: 'పరిమాణం', amount: 'మొత్తం', confirm: 'ఇది సరైనదేనా?', yes: 'అవును, సరైనది', no: 'కాదు, మార్చండి', saved: 'ఖాతాలో నమోదు చేశాను.', missingCustomer: 'ఎవరి ఖాతా?', missingAmount: 'ఎన్ని రూపాయలు?', missingType: 'బాకీనా, నగదు అమ్మకమా, బాకీ చెల్లింపా?', noise: 'క్షమించండి, స్పష్టంగా వినిపించలేదు. మరోసారి చెప్పండి.', choose: 'సరైన కస్టమర్‌ను ఎంచుకోండి.', ready: 'మాట్లాడి లెక్క నమోదు చేయండి లేదా అడగండి.', due: 'బాకీ', sales: 'నేటి అమ్మకాలు', received: 'వచ్చిన నగదు', newCredit: 'నేటి బాకీ', pending: 'మొత్తం బాకీ', recent: 'ఇటీవలి లావాదేవీలు', tools: 'ఇతర సేవలు', fraud: 'UPI స్క్రీన్‌షాట్ తనిఖీ', reminder: 'గుర్తు చేయండి', cancel: 'రద్దు', review: 'చూసి నిర్ధారించండి', empty: 'లావాదేవీలు లేవు', offline: 'ఆఫ్‌లైన్', online: 'ఆన్‌లైన్', correct: 'సరైన వివరాలు మళ్లీ చెప్పండి.', over: 'బాకీ కంటే ఎక్కువ చెల్లింపు నమోదు చేయలేం.', send: 'సందేశం పంపడానికి తెరవాలా?', opened: 'WhatsAppలో సందేశాన్ని తెరిచి పంపండి.', unverified: 'డబ్బు వచ్చిందో లేదో మీ బ్యాంక్ యాప్‌లో చూడండి.', risk: 'జాగ్రత్త, ఏదో తేడా ఉండవచ్చు.', noRisk: 'స్పష్టమైన తేడా కనిపించలేదు.', voice: 'వాయిస్', demo: 'డెమో మాటలు', all: 'అందరు కస్టమర్లు' }, ta: { home: 'முகப்பு', ledger: 'கணக்கு', daily: 'இன்றைய கணக்கு', hero: 'பேசுங்கள், கணக்கு எழுதுங்கள்.', sub: 'உங்கள் கடை, உங்கள் நம்பிக்கை.', mic: 'பேச அழுத்தவும்', listening: 'கேட்கிறேன்…', working: 'புரிந்துகொள்கிறேன்…', stop: 'நிறுத்து', try: 'மீண்டும் சொல்லுங்கள்', tap: 'தொட்டு பதிவு செய்', credit: 'கடன்', cash: 'ரொக்க விற்பனை', repayment: 'கடன் திருப்புதல்', customer: 'வாடிக்கையாளர்', item: 'பொருள்', qty: 'அளவு', amount: 'தொகை', confirm: 'இது சரியா?', yes: 'ஆம், சரி', no: 'இல்லை, மாற்று', saved: 'கணக்கில் பதிவு செய்துவிட்டேன்.', missingCustomer: 'யாருடைய கணக்கு?', missingAmount: 'எத்தனை ரூபாய்?', missingType: 'கடனா, ரொக்க விற்பனையா, கடன் திருப்புதலா?', noise: 'மன்னிக்கவும், தெளிவாக கேட்கவில்லை. மீண்டும் சொல்லுங்கள்.', choose: 'சரியான வாடிக்கையாளரை தேர்வு செய்யுங்கள்.', ready: 'பேசி கணக்கு எழுதுங்கள் அல்லது கேளுங்கள்.', due: 'பாக்கி', sales: 'இன்றைய விற்பனை', received: 'பெற்ற ரொக்கம்', newCredit: 'இன்றைய கடன்', pending: 'மொத்த பாக்கி', recent: 'சமீபத்திய பதிவுகள்', tools: 'பிற சேவைகள்', fraud: 'UPI படத்தை சரிபார்', reminder: 'நினைவூட்டு', cancel: 'ரத்து', review: 'பார்த்து உறுதி செய்', empty: 'பதிவுகள் இல்லை', offline: 'ஆஃப்லைன்', online: 'ஆன்லைன்', correct: 'சரியான விவரங்களை மீண்டும் சொல்லுங்கள்.', over: 'பாக்கியை விட அதிகமாக திருப்பிச் செலுத்த முடியாது.', send: 'செய்தி அனுப்ப திறக்கவா?', opened: 'WhatsApp இல் செய்தியைத் திறந்து அனுப்புங்கள்.', unverified: 'பணம் வந்ததா என்பதை உங்கள் வங்கி செயலியில் பாருங்கள்.', risk: 'கவனம், ஏதோ தவறு இருக்கலாம்.', noRisk: 'வெளிப்படையான தவறு தெரியவில்லை.', voice: 'குரல்', demo: 'மாதிரி வாக்கியங்கள்', all: 'அனைத்து வாடிக்கையாளர்கள்' } };
const codes = { en: 'en-IN', hi: 'hi-IN', te: 'te-IN', ta: 'ta-IN' }, items = { Rice: ['चावल', 'బియ్యం', 'அரிசி'], Oil: ['तेल', 'నూనె', 'எண்ணெய்'], Sugar: ['चीनी', 'చక్కెర', 'சர்க்கரை'], Milk: ['दूध', 'పాలు', 'பால்'], Flour: ['आटा', 'పిండి', 'மாவு'], Groceries: ['किराना', 'సరుకులు', 'மளிகை'] };
const idx = { hi: 0, te: 1, ta: 2 };
const localizedItem = (x, l) => items[x]?.[idx[l]] || x || '—';
const demo = { en: ['Ramesh bought two kilos of rice on credit for two hundred rupees', 'What is Ramesh’s balance?', 'Today’s summary', 'Send Ramesh a reminder', 'Lakshmi paid 180 rupees cash for 1 litre oil', 'Ramesh paid back 100 rupees'], hi: ['Ramesh ko 200 udhaar, 2 kilo chawal', 'Ramesh ka kitna baaki hai?', 'Aaj ka hisaab', 'Ramesh ko reminder bhejo', 'Lakshmi cash 180, 1 litre oil'], te: ['రమేష్ కి రెండు వందలు బాకీ, రెండు కిలో బియ్యం', 'రమేష్ బాకీ ఎంత?', 'ఈరోజు లెక్క', 'రమేష్ కి గుర్తు చేయండి', 'లక్ష్మి నగదు 180, 1 లీటర్ నూనె'], ta: ['ரமேஷ் இருநூறு கடன், இரண்டு கிலோ அரிசி', 'ரமேஷ் பாக்கி எவ்வளவு?', 'இன்று கணக்கு', 'ரமேஷ் நினைவூட்டு', 'லட்சுமி ரொக்கம் 180, 1 லிட்டர் எண்ணெய்'] };
const paths = { mic: 'M12 15a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v7a3 3 0 0 0 3 3ZM19 11v1a7 7 0 0 1-14 0v-1M12 19v3m-4 0h8', home: 'm3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z', ledger: 'M5 3h14v18H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM7 3v18m3-13h6m-6 4h6', daily: 'M3 3v18h18M7 16v-4m5 4V7m5 9V4', shield: 'M12 22s8-4 8-12V5l-8-3-8 3v5c0 8 8 12 8 12Zm-3-10 2 2 4-4', message: 'M21 11a9 9 0 0 1-9 9H3l2-4a9 9 0 1 1 16-5ZM8 11h8m-8 4h5', check: 'm5 12 4 4L19 6', volume: 'M3 9v6h4l5 4V5L7 9Zm13-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14', arrow: 'm9 18 6-6-6-6', stop: 'M7 7h10v10H7Z', close: 'm6 6 12 12M18 6 6 18', hand: 'M4 10h16v10H4zM8 14h2m2 0h2m2 0h1M8 17h8', sync: 'M20 7v5h-5M4 17v-5h5M5 7a8 8 0 0 1 14-1l1 6M4 12l1 6a8 8 0 0 0 14-1' };
function ico(n, size = 24) { return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }, h('path', { d: paths[n] })); }
function button(text, onClick, cls = 'secondary', icon) { return h('button', { className: cls, onClick, type: 'button' }, icon && ico(icon, 20), text); }
function readFile(file) { return new Promise((resolve, reject) => { let r = new FileReader(); r.onload = () => resolve(String(r.result).split(',')[1]); r.onerror = reject; r.readAsDataURL(file); }); }
async function api(url, data) { let r = await fetch(url, data === undefined ? {} : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }); if (!r.ok)
    throw Error('Request failed'); return r.json(); }
class App extends React.Component {
    constructor(p) { super(p); let l = get('kv-lang', 'auto'); if (l !== 'auto' && !L[l]) l = 'auto'; let cached = get('kv-rows', null); this.state = { lang: l, detected: l === 'auto' ? 'en' : l, screen: 'home', rows: cached || K.seed(), queue: get('kv-queue', []), online: navigator.onLine, cloud: false, mode: 'idle', note: '', pending: null, attempts: 0, form: false, formData: { customer: '', item: '', quantity: '', amount: '', type: '' }, fraud: false, meta: { transactionId: '', timestamp: '', success: false, editSigns: false }, result: null, image: '', demoOpen: false, transcript: '', source: '', reminder: null, launchUrl: null, syncError: '', audioError: false, privacy: false, customerFilter: null }; this.session = 0; this.lock = false; this.listening = false; this.syncing = false; this.speakToken = 0; this.cloudConsent = get('kv-cloud-consent', false); this.seen = get('kv-seen', []); this.boundOnline = () => this.setState({ online: navigator.onLine }, () => { if (navigator.onLine)
        this.sync(); }); }
    componentDidUpdate() { document.documentElement.lang = this.lang(); }
    componentDidMount() { document.documentElement.lang = this.lang(); window.addEventListener('online', this.boundOnline); window.addEventListener('offline', this.boundOnline); this.sync(); api('/api/status').then(s => this.setState({ cloud: s.cloudAI })).catch(() => { }); this.interval = setInterval(() => { if (navigator.onLine)
        this.sync(); }, 20000); }
    componentWillUnmount() { clearInterval(this.interval); window.removeEventListener('online', this.boundOnline); window.removeEventListener('offline', this.boundOnline); this.stopCapture(); }
    lang() { return this.state.lang === 'auto' ? this.state.detected : this.state.lang; }
    t() { return L[this.lang()] || L.en; }
    name(id) { let c = C.find(x => x.id === id); return c?.[this.lang()] || c?.name || '—'; }
    async sync() { if (this.syncing || !navigator.onLine)
        return; this.syncing = true; try {
        let sent = get('kv-queue', []), r = await api('/api/sync', { rows: sent }), current = get('kv-queue', []), rejected = r.rejected || [], remain = current.filter(x => !sent.some(y => y.id === x.id) || rejected.includes(x.id)), merged = [...r.rows, ...remain.filter(x => !r.rows.some(y => y.id === x.id) && !rejected.includes(x.id))];
        set('kv-queue', remain);
        set('kv-rows', merged);
        this.setState({ rows: merged, queue: remain, syncError: rejected.length ? 'Sync conflict: ' + rejected.length + ' entry needs review.' : '' });
    }
    catch (e) {
        this.setState({ syncError: 'Saved on device · sync pending' });
    }
    finally {
        this.syncing = false;
    } }
    speak(text, after) { let token = ++this.speakToken; this.setState({ note: text }); if (!('speechSynthesis' in window)) {
        this.setState({ audioError: true });
        return;
    } let u = new SpeechSynthesisUtterance(text); u.lang = codes[this.lang()]; u.rate = .88; let voices = speechSynthesis.getVoices(), v = voices.find(x => x.lang.toLowerCase() === u.lang.toLowerCase()) || voices.find(x => x.lang.startsWith(this.lang())); if (v)
        u.voice = v; this.setState({ audioError: !v }); speechSynthesis.cancel(); u.onend = () => { if (token === this.speakToken && after && !this.simulated)
        after(); }; u.onerror = () => { if (token === this.speakToken)
        this.setState({ audioError: true }); }; speechSynthesis.speak(u); }
    sayAmount(a) { if (a <= 5000)
        return String(a); let digit = { en: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'], hi: ['शून्य', 'एक', 'दो', 'तीन', 'चार', 'पाँच', 'छह', 'सात', 'आठ', 'नौ'], te: ['సున్నా', 'ఒకటి', 'రెండు', 'మూడు', 'నాలుగు', 'ఐదు', 'ఆరు', 'ఏడు', 'ఎనిమిది', 'తొమ్మిది'], ta: ['பூஜ்யம்', 'ஒன்று', 'இரண்டு', 'மூன்று', 'நான்கு', 'ஐந்து', 'ஆறு', 'ஏழு', 'எட்டு', 'ஒன்பது'] }[this.lang()]; return String(a).split('').map(d => d === '.' ? { en: 'point', hi: 'दशमलव', te: 'దశాంశం', ta: 'புள்ளி' }[this.lang()] : digit[Number(d)]).join(', '); }
    stopCapture() { this.session++; this.listening = false; clearTimeout(this.captureTimer); if (this.recognizer) {
        try {
            this.recognizer.abort();
        }
        catch (e) { }
        this.recognizer = null;
    } if (this.recorder && this.recorder.state === 'recording') {
        try {
            this.recorder.stop();
        }
        catch (e) { }
    } if (this.stream)
        this.stream.getTracks().forEach(t => t.stop()); this.setState({ mode: 'idle' }); }
    async listen(seconds = 9) {
        this.simulated = false;
        if (this.listening || this.state.mode === 'working')
            return;
        let ticket = ++this.session;
        this.listening = true;
        this.speakToken++;
        if (window.speechSynthesis)
            speechSynthesis.cancel();
        this.setState({ mode: 'listening', note: '', form: false });
        if (this.state.cloud && this.cloudConsent && navigator.onLine && navigator.mediaDevices && window.MediaRecorder) {
            try {
                let stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
                if (ticket !== this.session) {
                    stream.getTracks().forEach(t => t.stop());
                    return;
                }
                this.stream = stream;
                let rec = new MediaRecorder(stream), chunks = [];
                this.recorder = rec;
                rec.ondataavailable = e => { if (e.data.size)
                    chunks.push(e.data); };
                rec.onstop = async () => { clearTimeout(this.captureTimer); stream.getTracks().forEach(t => t.stop()); this.listening = false; if (ticket !== this.session)
                    return; this.setState({ mode: 'working' }); try {
                    let file = new Blob(chunks, { type: rec.mimeType.split(';')[0] });
                    if (file.size < 1000)
                        throw Error('No audio');
                    let r = await api('/api/audio', { mime: file.type, data: await readFile(file) });
                    if (ticket === this.session)
                        this.consume(r.transcript || '', r.confidence, r);
                }
                catch (e) {
                    if (ticket === this.session)
                        this.fail();
                } };
                rec.start();
                this.captureTimer = setTimeout(() => { if (rec.state === 'recording')
                    rec.stop(); }, seconds * 1000);
                return;
            }
            catch (e) {
                if (ticket !== this.session)
                    return;
            }
        }
        let SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) {
            this.listening = false;
            this.fail();
            return;
        }
        let r = new SR;
        this.recognizer = r;
        r.lang = codes[this.lang()];
        r.interimResults = false;
        r.maxAlternatives = 1;
        if (!navigator.onLine && 'processLocally' in r)
            r.processLocally = true;
        let done = false;
        const failed = () => { if (done || ticket !== this.session)
            return; done = true; this.listening = false; clearTimeout(this.captureTimer); this.fail(); };
        r.onresult = e => { if (done || ticket !== this.session)
            return; done = true; this.listening = false; clearTimeout(this.captureTimer); let a = e.results[0][0]; this.consume(a.transcript, a.confidence > 0 ? a.confidence : null); };
        r.onerror = failed;
        r.onend = failed;
        try {
            r.start();
            this.captureTimer = setTimeout(() => { try {
                r.stop();
            }
            catch (e) { } failed(); }, seconds * 1000);
        }
        catch (e) {
            failed();
        }
    }
    finishMic() { if (this.recorder && this.recorder.state === 'recording')
        this.recorder.stop();
    else if (this.recognizer) {
        try {
            this.recognizer.stop();
        }
        catch (e) { }
    } }
    fail() { let n = this.state.attempts + 1; this.setState({ attempts: n, mode: 'idle', form: n >= 2 && !this.state.pending && !this.state.reminder, source: 'Retry' }); this.speak(this.t().noise, n < 2 ? () => this.listen(5) : undefined); }
    async consume(text, confidence = 1, provided = null) {
        if (!text.trim() || (typeof confidence === 'number' && confidence < .55)) {
            this.fail();
            return;
        }
        let lang = this.state.lang === 'auto' ? (provided?.language && L[provided.language] ? provided.language : K.detect(text, this.lang())) : this.state.lang;
        this.setState({ detected: (this.state.pending?.stage === 'confirm' || this.state.reminder) && K.decision(text) !== null ? this.lang() : lang, transcript: text, attempts: 0, mode: 'working' }, async () => {
            let dec = K.decision(text);
            if (this.state.reminder) {
                if (dec === true) {
                    this.confirmReminder();
                    return;
                }
                if (dec === false) {
                    this.setState({ reminder: null, mode: 'idle' });
                    this.speak(this.t().cancel);
                    return;
                }
                this.setState({ mode: 'idle' });
                this.speak(this.t().send, () => this.listen(5));
                return;
            }
            let p = this.state.pending;
            if (p && p.stage === 'confirm') {
                if (dec === true) {
                    if (p.amount > 5000 && !/^(haan|han|ha|हाँ|हां|जी हाँ|yes|అవును|aama|aam|ஆமாம்|ஆம்)$/i.test(text.trim().replace(/[.!?,।]/g, ''))) {
                        this.setState({ mode: 'idle' });
                        this.speak(this.t().confirm);
                        return;
                    }
                    this.commit();
                    return;
                }
                if (dec === false) {
                    this.setState({ pending: null, mode: 'idle' });
                    this.speak(this.t().correct, () => this.listen(5));
                    return;
                }
                this.setState({ mode: 'idle' });
                this.speak(this.t().confirm, () => this.listen(5));
                return;
            }
            if (p && p.stage === 'missing') {
                let q = K.parse(text, lang);
                if (p.missing === 'customer') {
                    let names = K.names(text);
                    if (names.length === 1)
                        p = { ...p, customer: names[0].id };
                    else {
                        this.setState({ mode: 'idle' });
                        this.speak(this.t().choose);
                        return;
                    }
                }
                if (p.missing === 'amount') {
                    let raw = K.numbers(text);
                    let matches = raw.match(/\d+(?:\.\d+)?/g) || [];
                    p = { ...p, amount: matches.length === 1 && !/(?:^|\s|₹)-\s*\d|\b(?:minus|negative|point)\b/i.test(raw) ? Number(matches[0]) : null };
                }
                if (p.missing === 'type')
                    p = { ...p, type: q.type };
                this.prepare(p);
                return;
            }
            let parsed = provided || K.parse(text, lang);
            if (!provided && this.state.cloud && this.cloudConsent && navigator.onLine) {
                try {
                    parsed = await api('/api/parse', { text, lang });
                }
                catch (e) { }
            }
            this.setState({ source: parsed.source || 'rules', mode: 'idle' });
            if (!['entry', 'balance', 'summary', 'reminder'].includes(parsed.intent)) {
                this.fail();
                return;
            }
            if (parsed.source?.startsWith('gemini') && (!Number.isFinite(parsed.confidence) || parsed.confidence < .55)) {
                this.fail();
                return;
            }
            if (parsed.intent === 'summary') {
                this.showSummary(true);
                return;
            }
            if (parsed.intent === 'balance' || parsed.intent === 'reminder') {
                if (!C.some(c => c.id === parsed.customer)) {
                    this.setState({ pending: { ...parsed, stage: 'missing', missing: 'customer' } });
                    this.speak(this.t().choose, () => this.listen(5));
                    return;
                }
                this.resolveQuery(parsed);
                return;
            }
            this.prepare(parsed);
        });
    }
    resolveQuery(p) { this.setState({ pending: null, mode: 'idle' }); if (p.intent === 'balance') {
        let amount = K.balance(this.state.rows, p.customer);
        this.setState({ customerFilter: p.customer, screen: 'ledger' });
        this.speak(`${this.name(p.customer)}, ${this.t().due} ${amount} ${this.rupees()}.`);
    }
    else
        this.draftReminder(p.customer); }
    rupees() { return { en: 'rupees', hi: 'रुपये', te: 'రూపాయలు', ta: 'ரூபாய்' }[this.lang()]; }
    prepare(p) { if (p.intent === 'balance' || p.intent === 'reminder') {
        if (p.customer) {
            this.resolveQuery(p);
            return;
        }
    } let missing = K.validate(p); if (missing) {
        let key = { customer: 'missingCustomer', amount: 'missingAmount', type: 'missingType' }[missing];
        this.setState({ pending: { ...p, stage: 'missing', missing }, mode: 'idle', form: false });
        this.speak(this.t()[key], () => this.listen(5));
        return;
    } if (p.type === 'repayment' && p.amount > K.balance(this.state.rows, p.customer)) {
        this.setState({ pending: null, mode: 'idle' });
        this.speak(this.t().over);
        return;
    } let entry = { customer: p.customer, item: String(p.item || '').slice(0, 160), quantity: String(p.quantity || '').slice(0, 80), amount: p.amount, type: p.type, confidence: Number.isFinite(p.confidence) ? p.confidence : null, stage: 'confirm' }; this.setState({ pending: entry, form: false, mode: 'idle', screen: 'home' }, () => this.speak(`${this.name(entry.customer)}, ${this.sayAmount(entry.amount)} ${this.rupees()}, ${this.t()[entry.type]}, ${entry.quantity} ${localizedItem(entry.item, this.lang())}. ${this.t().confirm}`, () => this.listen(5))); }
    commit() { if (this.lock)
        return; let p = this.state.pending; if (!p || p.stage !== 'confirm' || K.validate(p))
        return; this.lock = true; this.stopCapture(); let row = { id: uid(), customer: p.customer, item: p.item, quantity: p.quantity, amount: p.amount, type: p.type, date: new Date().toISOString() }; try {
        let queue = [...get('kv-queue', []), row], rows = [row, ...this.state.rows];
        set('kv-queue', queue);
        set('kv-rows', rows);
        this.setState({ pending: null, rows, queue, receipt: row, mode: 'idle' }, () => { this.lock = false; this.speak(this.t().saved + ' ' + money(row.amount)); this.sync(); });
    }
    catch (e) {
        this.lock = false;
        this.setState({ note: 'Device storage unavailable. Entry not confirmed.' });
    } }
    showSummary(voice = false) { let s = K.summary(this.state.rows); this.setState({ screen: 'daily', pending: null, mode: 'idle' }); if (voice)
        this.speak(`${this.t().sales} ${s.sales} ${this.rupees()}. ${this.t().received} ${s.cash} ${this.rupees()}. ${this.t().pending} ${s.pending} ${this.rupees()}.`); }
    draftReminder(id) { let a = K.balance(this.state.rows, id), n = this.name(id), msg = { en: `Hello ${n}, your outstanding shop balance is ${money(a)}. Please pay when convenient. Thank you.`, hi: `नमस्ते ${n} जी, आपकी दुकान का ${money(a)} बाकी है। कृपया सुविधा से चुका दें। धन्यवाद।`, te: `నమస్కారం ${n} గారు, మీ దుకాణం బాకీ ${money(a)} ఉంది. వీలైనప్పుడు చెల్లించండి. ధన్యవాదాలు.`, ta: `வணக்கம் ${n}, உங்கள் கடை பாக்கி ${money(a)} உள்ளது. வசதியானபோது செலுத்துங்கள். நன்றி.` }[this.lang()]; if (a <= 0) {
        this.speak(`${n}, ${this.t().due} 0.`);
        return;
    } this.setState({ reminder: { id, msg }, pending: null, launchUrl: null, screen: 'home' }, () => this.speak(msg + ' ' + this.t().send, () => this.listen(5))); }
    confirmReminder() { let r = this.state.reminder; if (!r)
        return; this.stopCapture(); let url = 'https://wa.me/?text=' + encodeURIComponent(r.msg); this.setState({ reminder: null, launchUrl: url, mode: 'idle' }); this.speak(this.t().opened); }
    async upload(e) { let file = e.target.files[0]; if (!file)
        return; if (file.size > 7e6 || !['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
        this.setState({ note: 'Choose PNG, JPEG or WebP under 7 MB.' });
        return;
    } let img = URL.createObjectURL(file); if (this.state.image.startsWith('blob:'))
        URL.revokeObjectURL(this.state.image); this.setState({ image: img, result: null, meta: { transactionId: '', timestamp: '', success: false, editSigns: false }, inspecting: true }); try {
        if (!this.state.cloud || !this.cloudConsent || !navigator.onLine) {
            this.setState({ inspecting: false, note: 'Cloud image inspection is off. Check visible details below.' });
            return;
        }
        let m = await api('/api/inspect', { mime: file.type, data: await readFile(file) });
        this.setState({ meta: { transactionId: m.transactionId || '', timestamp: m.timestamp || '', success: m.success === true, editSigns: m.editSigns === true }, inspecting: false }, () => this.inspect('AI-assisted'));
    }
    catch (e) {
        this.setState({ inspecting: false, note: 'Image analysis unavailable. Use manual checks.' });
    } }
    inspect(source = 'Manual') { let m = this.state.meta, result = K.inspect(m, this.seen); if (m.transactionId && !this.seen.includes(m.transactionId)) {
        this.seen.push(m.transactionId);
        set('kv-seen', this.seen);
    } this.setState({ result: { ...result, source } }); this.speak((result.flags.length ? this.t().risk : this.t().noRisk) + ' ' + this.t().unverified); }
    updateForm(k, v) { this.setState(s => ({ formData: { ...s.formData, [k]: v } })); }
    navigate(s) { this.setState({ screen: s, customerFilter: null, form: false, fraud: false }); }
    renderForm() { let t = this.t(), f = this.state.formData; return h('section', { className: 'panel form-panel' }, h('div', { className: 'section-head' }, h('h2', null, t.tap), button('×', () => this.setState({ form: false }), 'icon-btn')), h('label', null, t.customer), h('div', { className: 'chips' }, C.map(c => h('button', { key: c.id, className: f.customer === c.id ? 'chip selected' : 'chip', onClick: () => this.updateForm('customer', c.id) }, this.name(c.id)))), h('label', null, t.type || 'Type'), h('div', { className: 'chips' }, ['credit', 'cash', 'repayment'].map(x => h('button', { key: x, className: f.type === x ? 'chip selected' : 'chip', onClick: () => this.updateForm('type', x) }, t[x]))), h('label', null, t.item), h('div', { className: 'chips' }, Object.keys(items).map(x => h('button', { key: x, className: f.item === x ? 'chip selected' : 'chip', onClick: () => this.updateForm('item', x) }, localizedItem(x, this.lang())))), h('label', null, t.amount), h('div', { className: 'amount-display' }, '₹ ' + (f.amount || '0')), h('div', { className: 'keypad' }, ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', '⌫'].map(n => h('button', { key: n, onClick: () => this.updateForm('amount', n === '⌫' ? f.amount.slice(0, -1) : f.amount.length < 11 && !(n === '.' && f.amount.includes('.')) ? f.amount + n : f.amount) }, n))), button(t.review, () => this.prepare({ ...f, amount: Number(f.amount), intent: 'entry', confidence: 1 }), 'primary wide', 'check')); }
    renderPending() { let p = this.state.pending, t = this.t(); if (!p)
        return null; return h('section', { className: 'panel pending' }, h('div', { className: 'eyebrow' }, '● ', p.stage === 'confirm' ? t.confirm : t['missing' + p.missing[0].toUpperCase() + p.missing.slice(1)]), p.stage === 'confirm' ? h('div', null, h('div', { className: 'receipt-main' }, h('div', null, h('h2', null, this.name(p.customer)), h('span', null, t[p.type], ' · ', p.quantity, ' ', localizedItem(p.item, this.lang()))), h('strong', null, money(p.amount))), h('div', { className: 'actions' }, button(p.amount > 5000 ? t.mic : t.yes, () => p.amount > 5000 ? this.listen(5) : this.commit(), 'primary', p.amount > 5000 ? 'mic' : 'check'), button(t.no, () => { this.stopCapture(); this.setState({ pending: null, form: true, formData: { ...p, amount: String(p.amount) } }); }, 'secondary', 'close')), h('small', null, Number.isFinite(p.confidence) ? 'Extraction confidence: ' + Math.round(p.confidence * 100) + '% (estimated) · ' : '', p.amount > 5000 ? 'High-value entry · spoken yes required' : 'Review the amount before saving.')) : h('div', null, p.missing === 'customer' && h('div', { className: 'chips' }, C.map(c => button(this.name(c.id), () => { this.stopCapture(); this.prepare({ ...p, customer: c.id }); }, 'chip'))), p.missing === 'type' && h('div', { className: 'chips' }, ['credit', 'cash', 'repayment'].map(x => button(t[x], () => { this.stopCapture(); this.prepare({ ...p, type: x }); }, 'chip'))), p.missing === 'amount' && button(t.tap, () => { this.stopCapture(); this.setState({ pending: null, form: true, formData: { ...p, amount: '' } }); }, 'secondary'), button(t.cancel, () => { this.stopCapture(); this.setState({ pending: null }); }, 'quiet'))); }
    renderFraud() { let t = this.t(), m = this.state.meta, r = this.state.result; return h('section', { className: 'panel fraud-panel' }, h('div', { className: 'section-head' }, h('h2', null, t.fraud), button('×', () => this.setState({ fraud: false }), 'icon-btn')), h('p', null, t.unverified), h('label', { className: 'upload' }, ico('shield', 30), ' Upload UPI screenshot', h('input', { type: 'file', accept: 'image/png,image/jpeg,image/webp', onChange: e => this.upload(e) })), this.state.image && h('img', { className: 'preview', src: this.state.image, alt: 'Uploaded payment screenshot' }), this.state.inspecting && h('p', null, 'Inspecting screenshot…'), h('div', { className: 'fields' }, h('label', null, 'UPI reference / RRN', h('input', { value: m.transactionId, inputMode: 'numeric', onChange: e => this.setState({ meta: { ...m, transactionId: e.target.value } }), placeholder: '12 digits' })), h('label', null, 'Visible timestamp (ISO or local date/time)', h('input', { value: m.timestamp, onChange: e => this.setState({ meta: { ...m, timestamp: e.target.value } }), placeholder: '2026-11-29T15:30:00+05:30' })), h('label', { className: 'check' }, h('input', { type: 'checkbox', checked: m.success, onChange: e => this.setState({ meta: { ...m, success: e.target.checked } }) }), 'Success status visible'), h('label', { className: 'check' }, h('input', { type: 'checkbox', checked: m.editSigns, onChange: e => this.setState({ meta: { ...m, editSigns: e.target.checked } }) }), 'Possible editing signs')), h('div', { className: 'actions' }, button('Check risk', () => this.inspect(), 'primary', 'shield'), button('Try flagged demo', () => this.setState({ meta: { transactionId: '12345', timestamp: new Date(Date.now() + 86400000).toISOString(), success: false, editSigns: true } }, () => this.inspect('Synthetic demo')), 'secondary')), r && h('div', { className: r.flags.length ? 'risk-result' : 'neutral-result' }, h('strong', null, r.flags.length ? t.risk : t.noRisk), h('p', null, r.message), h('small', null, r.source), h('ul', null, r.flags.map(x => h('li', { key: x }, x))))); }
    render() {
        let s = this.state, t = this.t(), sum = K.summary(s.rows);
        let rowView = r => h('div', { className: 'transaction', key: r.id }, h('div', { className: 'avatar small' }, ico(r.type === 'repayment' ? 'check' : 'ledger', 18)), h('div', { className: 'grow' }, h('strong', null, this.name(r.customer)), h('small', null, t[r.type], ' · ', localizedItem(r.item, this.lang()), ' · ', new Date(r.date).toLocaleDateString('en-IN'))), h('div', { className: 'right' }, h('strong', null, money(r.amount)), s.queue.some(q => q.id === r.id) && h('small', null, 'Pending sync')));
        let metric = (label, val, accent) => h('div', { className: 'metric ' + (accent ? 'accent' : '') }, h('span', null, label), h('strong', null, money(val)));
        return h('div', { className: 'app' }, h('header', null, h('div', { className: 'brand' }, h('div', { className: 'logo' }, ico('mic', 24)), h('div', null, h('strong', null, 'KhataVoice'), h('small', null, 'VOICE-FIRST KIRANA LEDGER'))), h('div', { className: 'status' }, h('span', { className: s.online ? 'dot' : 'dot offline' }), s.online ? t.online : t.offline)), h('main', null, h('div', { className: 'topline' }, h('div', { className: 'language' }, [['auto', 'Auto'], ['en', 'English'], ['hi', 'हिन्दी'], ['te', 'తెలుగు'], ['ta', 'தமிழ்']].map(([k, v]) => h('button', { key: k, className: s.lang === k ? 'active' : '', onClick: () => { this.stopCapture(); set('kv-lang', k); this.setState({ lang: k, detected: k === 'auto' ? s.detected : k }); } }, v))), h('button', { className: 'quiet cloud', onClick: () => this.setState({ privacy: !s.privacy }) }, s.cloud && this.cloudConsent ? '✦ AI connected' : '◉ Demo / privacy')), s.privacy && h('section', { className: 'panel' }, h('h2', null, 'Voice & privacy'), h('p', null, 'Browser speech may use a remote recognition service. Optional cloud AI sends audio, text or uploaded screenshots to Gemini only if you enable it. Demo transactions are stored on this device and local server.'), h('label', { className: 'check' }, h('input', { type: 'checkbox', checked: this.cloudConsent, onChange: e => { this.cloudConsent = e.target.checked; set('kv-cloud-consent', this.cloudConsent); this.forceUpdate(); } }), 'Allow cloud AI processing'), h('p', null, s.cloud ? 'Cloud key configured.' : 'No cloud key configured. Demo commands and local rules are available.')), s.screen === 'home' && h('div', null, h('section', { className: 'hero' }, h('div', { className: 'hero-copy' }, h('div', { className: 'eyebrow' }, '● YOUR DIGITAL KHATA'), h('h1', null, t.hero), h('p', null, t.sub), h('div', { className: 'hero-total' }, h('span', null, t.pending), h('strong', null, money(sum.pending)))), h('div', { className: 'mic-zone' }, h('button', { className: 'mic ' + (s.mode === 'listening' ? 'pulse' : ''), onClick: () => s.mode === 'listening' ? this.finishMic() : this.listen(), disabled: s.mode === 'working', 'aria-label': s.mode === 'listening' ? t.stop : t.mic }, ico(s.mode === 'listening' ? 'stop' : 'mic', 48)), h('strong', null, s.mode === 'listening' ? t.listening : s.mode === 'working' ? t.working : t.mic), h('small', null, s.lang === 'auto' ? (s.cloud && this.cloudConsent ? 'Auto language · cloud audio' : 'Auto text detection · ' + codes[this.lang()]) : codes[this.lang()]))), h('div', { className: 'voice-note', 'aria-live': 'polite' }, ico('volume', 22), h('div', { className: 'grow' }, h('strong', null, s.note || t.ready), s.transcript && h('small', null, '“' + s.transcript + '”')), s.note && h('button', { className: 'icon-btn', onClick: () => this.speak(s.note), 'aria-label': 'Replay spoken reply' }, ico('volume', 20))), s.attempts > 0 && button(t.try, () => this.listen(5), 'secondary', 'mic'), s.audioError && h('p', { className: 'notice' }, 'Matching voice may be unavailable on this device. Install a language voice or use the visual confirmation.'), this.renderPending(), s.receipt && h('section', { className: 'panel success' }, h('div', { className: 'eyebrow' }, ico('check', 18), ' ', t.saved), h('div', { className: 'receipt-main' }, h('strong', null, this.name(s.receipt.customer)), h('strong', null, money(s.receipt.amount)))), s.reminder && h('section', { className: 'panel pending' }, h('h2', null, t.reminder), h('p', null, s.reminder.msg), h('p', null, t.send), button(t.mic, () => this.listen(5), 'primary', 'mic'), button(t.cancel, () => { this.stopCapture(); this.setState({ reminder: null }); }, 'quiet')), s.launchUrl && h('section', { className: 'panel success' }, h('p', null, t.opened), h('a', { className: 'primary wide', href: s.launchUrl, target: '_blank', rel: 'noopener noreferrer' }, 'Open WhatsApp draft')), h('div', { className: 'quick-actions' }, button(t.tap, () => { this.stopCapture(); this.setState({ form: !s.form, pending: null }); }, 'secondary', 'hand'), button(t.demo, () => this.setState({ demoOpen: !s.demoOpen }), 'secondary', 'message')), s.demoOpen && h('section', { className: 'panel' }, h('h2', null, t.demo), h('small', null, 'Simulated transcript · no microphone needed'), demo[this.lang()].map(x => h('button', { key: x, className: 'demo-line', onClick: () => { this.stopCapture(); this.simulated = true; this.consume(x, 1); } }, x, ico('arrow', 17))), s.pending?.stage === 'confirm' && button('Simulate spoken yes', () => this.consume({ en: 'yes', hi: 'haan', te: 'అవును', ta: 'ஆம்' }[this.lang()], 1), 'secondary'), s.reminder && button('Simulate spoken yes (demo)', () => this.consume({ en: 'yes', hi: 'haan', te: 'అవును', ta: 'ஆம்' }[this.lang()], 1), 'secondary')), s.form && this.renderForm(), h('div', { className: 'section-head' }, h('h2', null, t.tools), h('span', { className: 'muted' }, 'SMART TOOLS')), h('div', { className: 'tool-grid' }, h('button', { className: 'tool', onClick: () => this.setState({ fraud: !s.fraud }) }, h('div', { className: 'tool-icon' }, ico('shield')), h('strong', null, t.fraud), h('small', null, 'Payment safety'), ico('arrow', 18)), h('button', { className: 'tool', onClick: () => this.navigate('ledger') }, h('div', { className: 'tool-icon gold' }, ico('message')), h('strong', null, t.reminder), h('small', null, 'WhatsApp draft'), ico('arrow', 18))), s.fraud && this.renderFraud(), h('div', { className: 'section-head' }, h('h2', null, t.recent), button(t.ledger, () => this.navigate('ledger'), 'quiet', 'arrow')), h('section', { className: 'panel transactions' }, [...s.rows].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3).map(rowView))), s.screen === 'ledger' && h('div', null, h('section', { className: 'page-title' }, h('div', { className: 'eyebrow' }, 'CUSTOMER BOOK'), h('h1', null, t.ledger), h('p', null, t.all)), h('div', { className: 'metrics' }, metric(t.pending, sum.pending, true), h('div', { className: 'metric' }, h('span', null, t.all), h('strong', null, C.length))), h('div', { className: 'customer-list' }, C.filter(c => !s.customerFilter || c.id === s.customerFilter).map(c => h('section', { className: 'panel customer', key: c.id }, h('div', { className: 'receipt-main' }, h('div', { className: 'person' }, h('div', { className: 'avatar' }, c.name[0]), h('div', null, h('h2', null, this.name(c.id)), h('small', null, c.name))), h('div', { className: 'right' }, h('small', null, t.due), h('strong', null, money(K.balance(s.rows, c.id))))), h('div', { className: 'actions' }, button(t.voice, () => this.speak(`${this.name(c.id)}, ${t.due} ${K.balance(s.rows, c.id)} ${this.rupees()}`), 'secondary', 'volume'), button(t.reminder, () => this.draftReminder(c.id), 'secondary', 'message'), button(t.repayment, () => { this.setState({ screen: 'home', form: true, formData: { customer: c.id, item: '', quantity: '', amount: '', type: 'repayment' } }); }, 'secondary'))))), s.customerFilter && button(t.all, () => this.setState({ customerFilter: null }), 'quiet'), h('div', { className: 'section-head' }, h('h2', null, t.recent)), h('section', { className: 'panel transactions' }, [...s.rows].filter(r => !s.customerFilter || r.customer === s.customerFilter).sort((a, b) => b.date.localeCompare(a.date)).map(rowView))), s.screen === 'daily' && h('div', null, h('section', { className: 'page-title' }, h('div', { className: 'eyebrow' }, 'TODAY · ' + K.day()), h('h1', null, t.daily), button(t.voice, () => this.showSummary(true), 'primary', 'volume')), h('div', { className: 'metrics' }, metric(t.sales, sum.sales, true), metric(t.received, sum.cash), metric(t.newCredit, sum.credit), metric(t.pending, sum.pending)), h('section', { className: 'panel' }, h('h2', null, 'Cash / credit sales'), h('div', { className: 'bar' }, h('div', { style: { width: (sum.sales ? 100 * (sum.sales - sum.credit) / sum.sales : 0) + '%' } })), h('div', { className: 'bar-legend' }, h('span', null, '● ', t.cash, ' ', money(sum.sales - sum.credit)), h('span', null, '● ', t.credit, ' ', money(sum.credit))), h('p', null, sum.count + ' transactions today')), h('section', { className: 'panel transactions' }, h('h2', null, t.recent), s.rows.filter(r => K.day(r.date) === K.day()).map(rowView))), h('footer', { className: 'sync-info' }, ico('sync', 17), s.syncError || (s.queue.length ? `${s.queue.length} pending sync` : 'Ledger up to date'), button('Sync', () => this.sync(), 'quiet')), h('div', { className: 'footnote' }, 'KhataVoice · Prototype · Verify payments in your bank app.')), h('nav', null, [['home', t.home], ['ledger', t.ledger], ['daily', t.daily]].map(([k, v]) => h('button', { key: k, onClick: () => this.navigate(k), className: s.screen === k ? 'nav-active' : '', 'aria-current': s.screen === k ? 'page' : undefined }, ico(k, 23), h('span', null, v)))));
    }
}
ReactDOM.render(h(App), document.getElementById('root'));
