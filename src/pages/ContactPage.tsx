import { useState, FormEvent } from 'react';
import { createClient } from '@supabase/supabase-js';
import { ArrowLeft, Send, RotateCcw, CheckCircle2, AlertCircle } from 'lucide-react';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

interface FormData {
  name: string;
  email: string;
  service: string;
  companyName: string;
  problems: string;
  additionalInfo: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  service?: string;
  problems?: string;
}

function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    service: '',
    companyName: '',
    problems: '',
    additionalInfo: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Ime je obvezno';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email je obvezen';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Vnesite veljaven email naslov';
    }

    if (!formData.service) {
      newErrors.service = 'Izberite storitev';
    }

    if (!formData.problems.trim()) {
      newErrors.problems = 'To polje je obvezno';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitStatus('idle');

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await supabase.from('contact_submissions').insert([
        {
          name: formData.name,
          email: formData.email,
          service: formData.service,
          company_name: formData.companyName,
          problems: formData.problems,
          additional_info: formData.additionalInfo,
        },
      ]);

      if (error) throw error;

      setSubmitStatus('success');
      handleReset();

      setTimeout(() => {
        setSubmitStatus('idle');
      }, 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      service: '',
      companyName: '',
      problems: '',
      additionalInfo: '',
    });
    setErrors({});
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 to-black py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <a
            href="/"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Nazaj na domačo stran</span>
          </a>
        </div>

        <div className="bg-gray-900 shadow-2xl shadow-black/50 rounded-lg overflow-hidden border border-gray-800">
          <div className="bg-gray-950 text-white px-8 py-6 border-b border-gray-800">
            <h1 className="text-3xl font-bold tracking-tight">Kontaktirajte Nas</h1>
            <p className="mt-2 text-gray-300 text-sm">
              Izpolnite obrazec in z vami se bomo povezali v najkrajšem možnem času
            </p>
          </div>

          {submitStatus === 'success' && (
            <div className="mx-8 mt-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-green-900">Uspešno poslano!</h3>
                <p className="text-sm text-green-700 mt-1">
                  Hvala za vaše povpraševanje. Kontaktirali vas bomo v najkrajšem možnem času.
                </p>
              </div>
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="mx-8 mt-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-red-900">Napaka pri pošiljanju</h3>
                <p className="text-sm text-red-700 mt-1">
                  Prišlo je do napake. Prosimo poskusite ponovno ali nas kontaktirajte direktno.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="px-8 py-8 space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-200 mb-2">
                Ime <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Vaše ime in priimek"
                className={`w-full px-4 py-3 bg-gray-800 text-white border ${
                  errors.name ? 'border-red-500' : 'border-gray-700'
                } rounded-lg focus:ring-2 focus:ring-white focus:border-transparent transition-all duration-200 outline-none placeholder-gray-500`}
              />
              {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-200 mb-2">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="vas.email@primer.si"
                className={`w-full px-4 py-3 bg-gray-800 text-white border ${
                  errors.email ? 'border-red-500' : 'border-gray-700'
                } rounded-lg focus:ring-2 focus:ring-white focus:border-transparent transition-all duration-200 outline-none placeholder-gray-500`}
              />
              {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="service" className="block text-sm font-medium text-gray-200 mb-2">
                Izberite storitev <span className="text-red-500">*</span>
              </label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className={`w-full px-4 py-3 bg-gray-800 text-white border ${
                  errors.service ? 'border-red-500' : 'border-gray-700'
                } rounded-lg focus:ring-2 focus:ring-white focus:border-transparent transition-all duration-200 outline-none`}
              >
                <option value="">-- Izberite storitev --</option>
                <option value="Spletne strani">Spletne strani</option>
                <option value="Integracija AI klepetalnice – chatbot">
                  Integracija AI klepetalnice – chatbot
                </option>
                <option value="Spletna stran + Integracija AI klepetalnice">
                  Spletna stran + Integracija AI klepetalnice
                </option>
              </select>
              {errors.service && <p className="mt-1 text-sm text-red-500">{errors.service}</p>}
            </div>

            <div>
              <label htmlFor="companyName" className="block text-sm font-medium text-gray-200 mb-2">
                Ime podjetja
              </label>
              <input
                type="text"
                id="companyName"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                placeholder="Ime vašega podjetja (neobvezno)"
                className="w-full px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded-lg focus:ring-2 focus:ring-white focus:border-transparent transition-all duration-200 outline-none placeholder-gray-500"
              />
            </div>

            <div>
              <label htmlFor="problems" className="block text-sm font-medium text-gray-200 mb-2">
                Katere težave želite rešiti? <span className="text-red-500">*</span>
              </label>
              <textarea
                id="problems"
                name="problems"
                value={formData.problems}
                onChange={handleChange}
                rows={4}
                placeholder="Opišite vaše težave, cilje ali pričakovanja..."
                className={`w-full px-4 py-3 bg-gray-800 text-white border ${
                  errors.problems ? 'border-red-500' : 'border-gray-700'
                } rounded-lg focus:ring-2 focus:ring-white focus:border-transparent transition-all duration-200 outline-none resize-none placeholder-gray-500`}
              />
              {errors.problems && <p className="mt-1 text-sm text-red-500">{errors.problems}</p>}
            </div>

            <div>
              <label
                htmlFor="additionalInfo"
                className="block text-sm font-medium text-gray-200 mb-2"
              >
                Dodatne informacije
              </label>
              <textarea
                id="additionalInfo"
                name="additionalInfo"
                value={formData.additionalInfo}
                onChange={handleChange}
                rows={3}
                placeholder="Kakršnekoli dodatne informacije, ki bi jih radi delili z nami (neobvezno)"
                className="w-full px-4 py-3 bg-gray-800 text-white border border-gray-700 rounded-lg focus:ring-2 focus:ring-white focus:border-transparent transition-all duration-200 outline-none resize-none placeholder-gray-500"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 bg-white text-black font-medium rounded-lg hover:bg-gray-200 focus:ring-4 focus:ring-white/20 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                    <span>Pošiljanje...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Pošlji</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleReset}
                disabled={isSubmitting}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-6 py-4 bg-gray-800 text-white font-medium border-2 border-gray-700 rounded-lg hover:border-gray-500 hover:bg-gray-700 focus:ring-4 focus:ring-gray-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Počisti</span>
              </button>
            </div>

            <p className="text-xs text-gray-400 text-center pt-2">
              <span className="text-red-500">*</span> Označena polja so obvezna
            </p>
          </form>
        </div>

        <div className="mt-8 text-center text-sm text-gray-400">
          <p>Potrebujete takojšnjo pomoč?</p>
          <p className="mt-1">
            Kontaktirajte nas direktno:{' '}
            <a href="mailto:info@vasepodjetje.si" className="text-white font-medium hover:underline">
              info@vasepodjetje.si
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;
