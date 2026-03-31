import React from 'react';

function FaqPage() {
  return (
    <>
      <h1>FAQ</h1>
      <ul className="faq-list">
        <li>
          <strong>What is Hackanomous?</strong>
          <p>Hackanomous is a Hack Club YSWS program where you build your AI skills, make something awesome to show off, and win AI credits and more. Submit any AI or ML project and get prizes like stickers, credits, or even a PC!</p>
        </li>
        <li>
          <strong>Time Tracking</strong>
          <p>
            How do I track my time spent coding or designing? Time tracking is important for project reviews. Use Hackatime, a free open-source tool for Hack Clubbers. It measures time spent on your project. If your editor is not supported, you can use <a href="https://lapse.hackclub.com" target="_blank" rel="noreferrer">Lapse</a>.
          </p>
        </li>

        <h2>Submitting Projects and Getting Bolts</h2>
        <li>
          <strong>How do I submit my project?</strong>
          <p>Submitting your project sends it to reviewers who give feedback and earn bolts (our currency)!</p>
        </li>
        <li>
          <strong>How do I get my bolts?</strong>
          <p>You receive bolts once your project is approved. The amount depends on quality and effort.</p>
        </li>
        <li>
          <strong>What can I spend my bolts on?</strong>
          <p>You can spend bolts on hardware funding or in the shop for AI credits, stickers, and more. Saving bolts lets you win bigger prizes.</p>
        </li>

        <h2>Rules and Restrictions</h2>
        <li>
          <strong>Who can take part?</strong>
          <p>Hackanomous is open to ages 13-18. Age verification is required before shipping prizes.</p>
        </li>
        <li>
          <strong>What kinds of projects can I make?</strong>
          <p>Any AI or ML project. Hardware and software are reviewed differently. No vibe coding. AI usage must be declared and under 30%.</p>
        </li>
        <li>
          <strong>Can I submit my project to other Hack Club programs?</strong>
          <p>No double-dipping. Hackanomous projects cannot be submitted to other reward-granting programs.</p>
        </li>
        <li>
          <strong>Can I collaborate with others?</strong>
          <p>Yes, up to 5 people. Each contributor must have their own commits, Hackatime hours, and project page.</p>
        </li>
        <li>
          <strong>Can I use AI?</strong>
          <p>Yes, as long as you contribute meaningful work and declare usage. Max 30% AI.</p>
        </li>

        <li>
          <strong>How do I join Hack Club Slack?</strong>
          <p>
            To join the community, visit <a href="https://slack.hackclub.com/" target="_blank" rel="noreferrer">Hack Club Slack</a> and follow the signup steps.
          </p>
        </li>
      </ul>
    </>
  );
}

export default FaqPage;
