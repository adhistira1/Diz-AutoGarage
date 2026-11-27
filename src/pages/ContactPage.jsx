import { useState } from 'react';
import { useLanguage } from '../hooks/useLanguage';

function ContactPage() {
  const { t } = useLanguage();
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    topicIndex: '0',
    message: '',
  });
  const [submittedInfo, setSubmittedInfo] = useState(null);

  function handleToggleFaq(index) {
    setOpenFaqIndex((prev) => (prev === index ? null : index));
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmittedInfo({
      name: formData.name.trim(),
      contact: formData.contact.trim(),
    });
    setFormData({
      name: '',
      contact: '',
      topicIndex: '0',
      message: '',
    });
  }

  return (
    <main className="max-w-[1200px] mx-auto px-6 py-10">
      <div className="mb-8">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#9E7B56] dark:text-[#C49B6E] mb-1">
          {t.contact.eyebrow}
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#222423] dark:text-[#F2F2EE]">
          {t.contact.title}
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="flex flex-col gap-6">
          <section className="editorial-border rounded-2xl bg-[#E5E4DE]/50 dark:bg-[#1E201D] p-6 sm:p-8">
            <h2 className="font-editorial text-2xl font-semibold text-[#222423] dark:text-[#F2F2EE] mb-4">
              {t.contact.channelsTitle}
            </h2>

            <div className="divide-y divide-[#222423]/10 dark:divide-white/10 text-sm">
              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="text-[#222423]/65 dark:text-[#A8A7A0]">
                  {t.contact.whatsappLabel}
                </span>
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#4A5240] dark:text-[#C49B6E] hover:text-[#9E7B56] dark:hover:text-[#F2F2EE] transition-colors"
                >
                  {t.contact.whatsappValue}
                </a>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="text-[#222423]/65 dark:text-[#A8A7A0]">
                  {t.contact.instagramLabel}
                </span>
                <a
                  href="https://instagram.com/diz.autogarage"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#222423] dark:text-[#F2F2EE] hover:text-[#9E7B56] dark:hover:text-[#C49B6E] transition-colors"
                >
                  {t.contact.instagramValue}
                </a>
              </div>

              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="text-[#222423]/65 dark:text-[#A8A7A0]">
                  {t.contact.emailLabelChannel}
                </span>
                <a
                  href="mailto:halo@dizautogarage.com"
                  className="font-semibold text-[#222423] dark:text-[#F2F2EE] hover:text-[#9E7B56] dark:hover:text-[#C49B6E] transition-colors"
                >
                  {t.contact.emailValue}
                </a>
              </div>

              <div className="pt-3.5 flex items-center justify-between gap-4">
                <span className="text-[#222423]/65 dark:text-[#A8A7A0]">
                  {t.contact.hoursLabel}
                </span>
                <span className="font-medium text-[#222423] dark:text-[#F2F2EE]">
                  {t.contact.hoursValue}
                </span>
              </div>
            </div>
          </section>

          <section className="editorial-border rounded-2xl bg-[#E5E4DE]/50 dark:bg-[#1E201D] p-6 sm:p-8">
            <h2 className="font-editorial text-2xl font-semibold text-[#222423] dark:text-[#F2F2EE] mb-4">
              {t.contact.faqTitle}
            </h2>

            <div className="flex flex-col gap-3">
              {t.contact.faqs.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.question}
                    className="hairline-border rounded-lg bg-[#F2F2EE] dark:bg-[#141513] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => handleToggleFaq(idx)}
                      aria-expanded={isOpen}
                      className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 text-sm font-semibold text-[#222423] dark:text-[#F2F2EE] hover:text-[#4A5240] dark:hover:text-[#C49B6E] transition-colors cursor-pointer"
                    >
                      <span>{item.question}</span>
                      <span
                        className="text-base font-normal text-[#9E7B56] dark:text-[#C49B6E] shrink-0"
                        aria-hidden="true"
                      >
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-4 pb-4 pt-1 text-sm text-[#222423]/75 dark:text-[#C8C7C0] leading-relaxed border-t border-[#222423]/8 dark:border-white/10">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <section className="bg-[#E5E4DE]/50 dark:bg-[#1E201D] border border-[#222423]/10 dark:border-white/10 rounded-2xl p-8">
          <h2 className="font-editorial text-2xl font-semibold text-[#222423] dark:text-[#F2F2EE] mb-2">
            {t.contact.sendMessageTitle}
          </h2>
          <p className="text-sm text-[#222423]/70 dark:text-[#C8C7C0] mb-6">
            {t.contact.sendMessageDesc}
          </p>

          {submittedInfo && (
            <div
              className="mb-6 rounded-lg bg-[#4A5240]/10 dark:bg-[#5D6750]/20 border border-[#4A5240]/25 dark:border-[#5D6750]/40 p-4 text-sm text-[#222423] dark:text-[#F2F2EE]"
              role="status"
            >
              <p className="font-semibold text-[#4A5240] dark:text-[#c7d1ba] mb-0.5">
                {t.contact.successTitle}
              </p>
              <p className="text-[#222423]/80 dark:text-[#C8C7C0]">
                {t.contact.successBody(submittedInfo.name, submittedInfo.contact)}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#222423]/75 dark:text-[#C8C7C0] mb-1.5"
              >
                {t.contact.nameLabel}
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder={t.contact.namePlaceholder}
                className="hairline-border w-full px-3.5 py-2.5 rounded-md bg-[#F2F2EE] dark:bg-[#141513] text-sm text-[#222423] dark:text-[#F2F2EE] placeholder:text-[#222423]/40 dark:placeholder:text-[#A8A7A0] focus:outline-none focus:border-[#4A5240] dark:focus:border-[#C49B6E]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-info"
                className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#222423]/75 dark:text-[#C8C7C0] mb-1.5"
              >
                {t.contact.contactInputLabel}
              </label>
              <input
                id="contact-info"
                name="contact"
                type="text"
                required
                value={formData.contact}
                onChange={handleChange}
                placeholder={t.contact.contactInputPlaceholder}
                className="hairline-border w-full px-3.5 py-2.5 rounded-md bg-[#F2F2EE] dark:bg-[#141513] text-sm text-[#222423] dark:text-[#F2F2EE] placeholder:text-[#222423]/40 dark:placeholder:text-[#A8A7A0] focus:outline-none focus:border-[#4A5240] dark:focus:border-[#C49B6E]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-topic"
                className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#222423]/75 dark:text-[#C8C7C0] mb-1.5"
              >
                {t.contact.topicLabel}
              </label>
              <select
                id="contact-topic"
                name="topicIndex"
                value={formData.topicIndex}
                onChange={handleChange}
                className="hairline-border w-full px-3.5 py-2.5 rounded-md bg-[#F2F2EE] dark:bg-[#141513] text-sm text-[#222423] dark:text-[#F2F2EE] focus:outline-none focus:border-[#4A5240] dark:focus:border-[#C49B6E]"
              >
                {t.contact.topics.map((topic, idx) => (
                  <option key={topic} value={String(idx)}>
                    {topic}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold uppercase tracking-[0.08em] text-[#222423]/75 dark:text-[#C8C7C0] mb-1.5"
              >
                {t.contact.messageLabel}
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder={t.contact.messagePlaceholder}
                className="hairline-border w-full px-3.5 py-2.5 rounded-md bg-[#F2F2EE] dark:bg-[#141513] text-sm text-[#222423] dark:text-[#F2F2EE] placeholder:text-[#222423]/40 dark:placeholder:text-[#A8A7A0] focus:outline-none focus:border-[#4A5240] dark:focus:border-[#C49B6E] resize-y"
              />
            </div>

            <button
              type="submit"
              className="mt-1 w-full py-3 px-6 rounded-md bg-[#4A5240] hover:bg-[#3A4132] dark:bg-[#5D6750] dark:hover:bg-[#6A755B] text-[#F2F2EE] text-sm font-medium transition-colors cursor-pointer"
            >
              {t.contact.submitBtn}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}

export default ContactPage;
