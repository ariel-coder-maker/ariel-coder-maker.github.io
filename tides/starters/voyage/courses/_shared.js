/* Shared by every course. The Google Form that collects logbook answers, feedback and result codes
   (Dillon's form "Tides of Inquiry: logbook answers"; responses go to its linked Sheet).
   Students give their class nickname, not their real name. A course can override this with its own `form`. */
window.VOYAGE_FORM = {
  action: 'https://docs.google.com/forms/d/e/1FAIpQLSd_SaHu7l4icSvlXFA25tIXgCjWF7UFuvPB2t2X0ACKUPYr7A/formResponse',
  name: 'entry.2023315431', island: 'entry.2037069862', question: 'entry.1010587273', answer: 'entry.1417172827'
};

/* Online saves (nickname + 4-digit PIN). The /exec URL of the teacher's Apps Script web app (tools/cloud/Code.gs,
   steps in tools/cloud/SETUP.md). Empty = no sign-in; saves stay in each browser as before. */
window.VOYAGE_CLOUD = window.VOYAGE_CLOUD || '';
