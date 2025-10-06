import React from 'react';
import { Star, Crown } from 'lucide-react';
import { Language } from '../App';

interface PremiumProps {
	currentLanguage: Language;
}

const translations = {
	fr: {
		title: 'Espace Premium',
		subtitle: 'Accédez à des contenus exclusifs et à des fonctionnalités avancées',
		features: [
			'Visites guidées privées virtuelles',
			'Accès aux archives numériques complètes',
			'Conférences exclusives avec les conservateurs',
			'Téléchargements haute résolution',
			'Support prioritaire multilingue',
			'Accès anticipé aux nouvelles expositions'
		],
		cta: 'Devenir membre Premium',
		comingSoon: 'Bientôt disponible'
	},
	ar: {
		title: 'مساحة بريميوم',
		subtitle: 'الوصول إلى محتوى حصري وميزات متقدمة',
		features: [
			'جولات خاصة افتراضية',
			'الوصول إلى الأرشيف الرقمي الكامل',
			'محاضرات حصرية مع القيمين',
			'تحميلات عالية الدقة',
			'دعم أولوي متعدد اللغات',
			'وصول مبكر للمعارض الجديدة'
		],
		cta: 'كن عضواً بريميوم',
		comingSoon: 'قريباً'
	},
	wo: {
		title: 'Kàddu Premium',
		subtitle: 'Amal ci mbir yu njëkk ak jëfandikoo yu gën a rafet',
		features: [
			'Yëngal bu njëkk bu boole',
			'Dugg ci archive numérique yu tollof',
			'Conférence yu njëkk ak conservateur yi',
			'Téléchargement yu gën a rafet',
			'Jàmm bu njëkk ci làkk yu bari',
			'Dugg bu njëkk ci wonewu yu bees'
		],
		cta: 'Bëgg a dugg ci Premium',
		comingSoon: 'Dinaa ñëw ba pare'
	},
	en: {
		title: 'Premium Area',
		subtitle: 'Access exclusive content and advanced features',
		features: [
			'Private virtual guided tours',
			'Complete digital archives access',
			'Exclusive conferences with curators',
			'High-resolution downloads',
			'Priority multilingual support',
			'Early access to new exhibitions'
		],
		cta: 'Become a Premium Member',
		comingSoon: 'Coming soon'
	}
};

const Premium: React.FC<PremiumProps> = ({ currentLanguage }) => {
	const t = translations[currentLanguage];
	const isRTL = currentLanguage === 'ar';

	return (
		<section id="premium" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-50 to-amber-50">
			<div className="max-w-4xl mx-auto rounded-3xl shadow-2xl bg-white/90 p-10 flex flex-col items-center text-center">
				<div className="flex items-center space-x-4 mb-6 justify-center">
					<Crown className="w-10 h-10 text-amber-500" />
					<h2 className="text-4xl font-bold text-amber-800" dir={isRTL ? 'rtl' : 'ltr'}>{t.title}</h2>
				</div>
				<p className="text-xl text-gray-700 mb-8 max-w-2xl" dir={isRTL ? 'rtl' : 'ltr'}>{t.subtitle}</p>

				<ul className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10 w-full max-w-3xl">
					{t.features.map((feature, idx) => (
						<li key={idx} className="flex items-center space-x-3 bg-amber-50 rounded-xl p-5 shadow-sm" dir={isRTL ? 'rtl' : 'ltr'}>
							<Star className="w-6 h-6 text-amber-400 flex-shrink-0" />
							<span className="text-lg font-medium text-gray-800">{feature}</span>
						</li>
					))}
				</ul>

				<button
					className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:from-amber-600 hover:to-orange-700 transition-all duration-300 mb-4"
					disabled
				>
					{t.cta}
				</button>
				<div className="text-amber-600 font-semibold text-sm opacity-80">{t.comingSoon}</div>
			</div>
		</section>
	);
};

export default Premium;