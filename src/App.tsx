import { motion } from 'motion/react';
import { Gavel, Scale, Home, Languages, Phone, MapPin, CheckCircle2 } from 'lucide-react';

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100 py-4">
    <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
      <div className="flex flex-col">
        <span className="font-serif text-xl font-bold tracking-tight text-navy">ΓΕΩΡΓΙΟΣ Π. ΚΟΜΠΟΥΓΙΑΣ</span>
        <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-warm-grey">Δικηγόρος παρ' Εφέταις</span>
      </div>
      <div className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-wider text-warm-grey">
        <a href="#services" className="hover:text-navy transition-colors">Υπηρεσίες</a>
        <a href="#specialization" className="hover:text-navy transition-colors">Εξειδίκευση</a>
        <a href="#international" className="hover:text-navy transition-colors">Διεθνή</a>
        <a href="#contact" className="hover:text-navy transition-colors">Επικοινωνία</a>
      </div>
      <a href="tel:6945999651" className="bg-navy text-white px-5 py-2 text-sm font-semibold hover:bg-navy-light transition-colors">
        6945999651
      </a>
    </div>
  </nav>
);

const Hero = () => (
  <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-white">
    <div className="absolute top-0 right-0 w-1/3 h-full bg-stone skew-x-12 translate-x-20 -z-10" />
    <div className="max-w-7xl mx-auto px-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl"
      >
        <h1 className="font-serif text-5xl md:text-7xl leading-[1.1] text-navy mb-8">
          Έγκριτη Νομική Εκπροσώπηση – <br className="hidden md:block" />
          <span className="italic">Με Συνέπεια και Σεβασμό στον Εντολέα.</span>
        </h1>
        <p className="text-xl text-warm-grey mb-10 leading-relaxed font-light">
          Παροχή νομικών υπηρεσιών υψηλού επιπέδου στην Πάτρα, με έμφαση στην οικογενειακή και προσωπική σας ασφάλεια.
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="#contact" className="bg-navy text-white px-8 py-4 font-semibold hover:bg-navy-light transition-all">
            Κλείστε Ραντεβού
          </a>
          <div className="flex items-center gap-4 px-8 py-4 border border-navy text-navy font-semibold">
            <Phone size={18} />
            6945999651
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

const TrustSignals = () => (
  <section className="bg-stone py-16 border-y border-gray-100">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-3 gap-12">
        {[
          { label: "Αξιόπιστος", desc: "Σχέσεις εμπιστοσύνης με διαφανείς διαδικασίες." },
          { label: "Σοβαρός", desc: "Επαγγελματική προσέγγιση σε κάθε νομική πρόκληση." },
          { label: "Ευγενής", desc: "Ανθρώπινη επικοινωνία με ενσυναίσθηση." }
        ].map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
            className="flex flex-col gap-2"
          >
            <CheckCircle2 className="text-navy mb-2" size={24} />
            <h3 className="font-serif text-2xl text-navy">{item.label}</h3>
            <p className="text-warm-grey text-sm">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Services = () => (
  <section id="services" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="mb-16">
        <h2 className="legal-section-title">Τομείς Εξειδίκευσης</h2>
        <div className="w-20 h-1 bg-navy" />
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        <div className="legal-card" id="specialization">
          <Scale className="text-navy mb-6" size={40} />
          <h3 className="font-serif text-2xl mb-4">Οικογενειακό Δίκαιο</h3>
          <p className="text-warm-grey text-sm mb-6 leading-relaxed">
            Διαχείριση ευαίσθητων οικογενειακών ζητημάτων όπως διαζύγια, διατροφές και επιμέλεια τέκνων με απόλυτο σεβασμό και επαγγελματισμό.
          </p>
          <ul className="text-sm space-y-2 text-navy/80 italic">
            <li>• Συναινετικά & Κατ' αντιδικία διαζύγια</li>
            <li>• Ρύθμιση επικοινωνίας</li>
            <li>• Οικονομικές διαφορές</li>
          </ul>
        </div>

        <div className="legal-card">
          <Home className="text-navy mb-6" size={40} />
          <h3 className="font-serif text-2xl mb-4">Ακίνητα & Κτηματολόγιο</h3>
          <p className="text-warm-grey text-sm mb-6 leading-relaxed">
            Διασφάλιση των συναλλαγών σας μέσω λεπτομερούς ελέγχου τίτλων και νομικής υποστήριξης σε αγοραπωλησίες και διεκδικήσεις.
          </p>
          <ul className="text-sm space-y-2 text-navy/80 italic">
            <li>• Έλεγχος τίτλων ιδιοκτησίας</li>
            <li>• Συμβολαϊκή υποστήριξη</li>
            <li>• Ενστάσεις Κτηματολογίου</li>
          </ul>
        </div>

        <div className="legal-card">
          <Gavel className="text-navy mb-6" size={40} />
          <h3 className="font-serif text-2xl mb-4">Ποινικό Δίκαιο</h3>
          <p className="text-warm-grey text-sm mb-6 leading-relaxed">
            Υπεύθυνη νομική εκπροσώπηση σε όλα τα στάδια της ποινικής διαδικασίας, από τη σύνταξη μηνύσεων έως την παράσταση στο δικαστήριο.
          </p>
          <ul className="text-sm space-y-2 text-navy/80 italic">
            <li>• Σύνταξη μηνύσεων</li>
            <li>• Παράσταση σε ανακρίσεις</li>
            <li>• Ποινική υπεράσπιση</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
);

const International = () => (
  <section id="international" className="py-24 bg-stone relative">
    <div className="max-w-7xl mx-auto px-6">
      <div className="bg-white p-12 md:p-20 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-12 items-center">
        <div className="flex-1">
          <Languages className="text-navy mb-6" size={48} />
          <h2 className="font-serif text-4xl text-navy mb-6 leading-tight">
            Διεθνείς Υποθέσεις & Επίσημες Μεταφράσεις
          </h2>
          <p className="text-warm-grey leading-relaxed mb-6">
            Το γραφείο μας παρέχει ολοκληρωμένες υπηρεσίες σε πελάτες από το εξωτερικό, αναλαμβάνοντας τον χειρισμό υποθέσεων και την παροχή επίσημων μεταφράσεων.
          </p>
          <div className="flex gap-4">
            <span className="px-4 py-2 bg-stone text-navy font-bold text-sm tracking-widest border border-gray-200">GERMAN</span>
            <span className="px-4 py-2 bg-stone text-navy font-bold text-sm tracking-widest border border-gray-200">ENGLISH</span>
          </div>
        </div>
        <div className="flex-1 text-center md:text-left border-l border-gray-100 md:pl-12">
          <h4 className="text-xs uppercase tracking-widest text-warm-grey mb-4 font-bold">Υπηρεσίες Μετάφρασης</h4>
          <ul className="space-y-4 text-navy">
            {[
              "Νομικά και Διοικητικά έγγραφα",
              "Πιστοποιητικά και Τίτλοι σπουδών",
              "Επίσημη επικύρωση μεταφράσεων",
              "Επικοινωνία με ξένες αρχές"
            ].map((skill, i) => (
              <li key={i} className="flex items-center gap-3">
                <CheckCircle2 size={16} className="text-navy/50" />
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

const Contact = () => (
  <section id="contact" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-20">
        <div>
          <h2 className="legal-section-title">Στοιχεία Επικοινωνίας</h2>
          <p className="text-warm-grey mb-12">
            Για τον προγραμματισμό ραντεβού ή για επείγοντα νομικά ζητήματα, μπορείτε να επικοινωνήσετε απευθείας μαζί μας.
          </p>
          
          <div className="space-y-8">
            <div className="flex gap-6 items-start">
              <div className="bg-stone p-4 text-navy">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold text-sm uppercase tracking-wider text-warm-grey mb-1">Διεύθυνση</h4>
                <address className="not-italic text-lg text-navy">
                  Καραϊσκάκη 140, Πάτρα<br />
                  Κέντρο, Τ.Κ. 26221
                </address>
              </div>
            </div>

            <div className="flex gap-6 items-start">
              <div className="bg-stone p-4 text-navy">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-bold text-sm uppercase tracking-wider text-warm-grey mb-1">Τηλέφωνο</h4>
                <p className="text-lg text-navy">6945 999 651</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-navy p-12 text-white flex flex-col justify-center">
          <h3 className="font-serif text-3xl mb-6 italic">Δικηγόρος παρ' Εφέταις στην Πάτρα</h3>
          <p className="text-blue-100/70 mb-8 leading-relaxed">
            Ο Γεώργιος Π. Κομπούγιας και η ομάδα των συνεργατών του προσφέρουν αξιόπιστη νομική υποστήριξη με απόλυτη εχεμύθεια.
          </p>
          <a 
            href="tel:6945999651" 
            className="inline-block border-2 border-white/30 px-8 py-4 font-bold text-center hover:bg-white hover:text-navy transition-all"
          >
            ΚΑΛΕΣΤΕ ΤΩΡΑ
          </a>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-navy text-blue-100/40 py-12 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:row justify-between items-center gap-6">
      <div className="text-center md:text-left">
        <p className="text-white font-serif text-lg mb-1 tracking-tight">ΓΕΩΡΓΙΟΣ Π. ΚΟΜΠΟΥΓΙΑΣ</p>
        <p className="text-xs uppercase tracking-widest font-medium">Δικηγορικό Γραφείο Πάτρα © {new Date().getFullYear()}</p>
      </div>
      <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] font-medium">
        <span>Patras Law Society Member</span>
        <span>Court of Appeals Attorney</span>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <TrustSignals />
        <Services />
        <International />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
