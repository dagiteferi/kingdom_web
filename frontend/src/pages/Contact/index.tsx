import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import SeoHead from '@/components/SeoHead';

const Contact = () => {
  const { t } = useTranslation();

  const contactInfo = [
    {
      icon: Phone,
      label: t('common.phone'),
      value: '+251 90 554 3858',
      href: 'tel:+251905543858',
    },
    {
      icon: Phone,
      label: t('common.phone'),
      value: '+251 99 703 6354',
      href: 'tel:+251997036354',
    },
    {
      icon: Mail,
      label: t('common.email'),
      value: 'heavenonearthkingdomfamily@gmail.com',
      href: 'mailto:heavenonearthkingdomfamily@gmail.com',
    },
    {
      icon: MessageCircle,
      label: t('contactPage.telegram'),
      value: '@kingdomfamilyyy',
      href: 'https://t.me/kingdomfamilyyy',
    },
    {
      icon: MapPin,
      label: t('common.location'),
      value: t('contactInfo.address'),
      href: '#map',
    },
  ];

  return (
    <>
      <SeoHead
        title="Contact Us | Heaven on Earth Kingdom Family Ministries"
        description="Contact Heaven on Earth Kingdom Family Ministries in Addis Ababa, Ethiopia. Call +251905543858, email heavenonearthkingdomfamily@gmail.com, or message us on Telegram @kingdomfamilyyy."
        canonicalUrl="https://wearehoek.vercel.app/contact"
        keywords={['contact church Addis Ababa', 'church phone number Ethiopia', 'Heaven on Earth contact', 'church address Addis Ababa', 'church email Ethiopia']}
        ogTitle="Contact Us | Heaven on Earth Kingdom Family Ministries"
        ogDescription="Get in touch with our church in Addis Ababa. Phone, email, Telegram and location information."
        ogImage="https://wearehoek.vercel.app/logo.png"
      />
      <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary via-primary/95 to-primary/90 py-20 md:py-28">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">
              {t('contactPage.title')}
            </h1>
            <p className="text-primary-foreground/80 text-lg">
              {t('contactPage.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-2xl font-bold text-primary mb-8">
              {t('contactPage.getInTouch')}
            </h2>
            
            <div className="space-y-6 mb-10">
              {contactInfo.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border hover:border-secondary/30 hover:shadow-card transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center group-hover:bg-secondary transition-colors">
                    <item.icon className="w-6 h-6 text-secondary group-hover:text-secondary-foreground transition-colors" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{item.label}</p>
                    <p className="font-medium text-foreground group-hover:text-secondary transition-colors break-all">
                      {item.value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Bank Details */}
            <div className="bg-secondary/10 rounded-xl p-6 mt-6 border border-secondary/20">
              <h3 className="font-heading text-lg font-bold text-primary mb-4">{t('giving.bankDetails')}</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t('giving.bankTransfer.bank')}</span>
                  <span className="font-medium text-foreground">{t('giving.bankTransfer.bankName')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t('giving.bankTransfer.account')}</span>
                  <span className="font-medium text-foreground">{t('giving.bankTransfer.accountNumber')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{t('giving.bankTransfer.swift')}</span>
                  <span className="font-medium text-foreground">{t('giving.bankTransfer.swiftCode')}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <ContactForm />
          </motion.div>
        </div>
      </section>

      {/* Map Section */}
      <section id="map" className="bg-muted py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="aspect-[21/9] rounded-xl overflow-hidden shadow-card"
            >
              <iframe
                title="Church Location - Adama, Ethiopia"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31526.94!2d39.2493!3d8.5145!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b1f4c7f02e995%3A0xb66978f36cfe7998!2sAdama%2C%20Ethiopia!5e0!3m2!1sen!2set!4v1717000000001!5m2!1sen!2set"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </div>
        </div>
      </section>
    </div>
    </>
  );
};

export default Contact;
