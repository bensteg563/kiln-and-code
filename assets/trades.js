(() => {
  'use strict';
  const el = id => document.getElementById(id);
  const examples = {
    metalwork: {
      town:'Falkirk', brand:'Forth Metalwork', region:'Falkirk & Central Scotland',
      title:'Steel gates, made to fit.',
      copy:'From a single garden gate to a pair of driveway gates, choose a finish and tell us the size of your opening.',
      image:'Illustration of a pair of arched steel gates between stone pillars',
      note:'The sample asks about the opening, finish and fitting so a fabricator can see what the job involves.',
      questions:[
        ['What do you need?','a pair of driveway gates','a single garden gate','a side gate'],
        ['Approximate opening','3.2 m','1 m','1.2 m','2.8 m','4 m','unsure'],
        ['Finish','black powder coating','a galvanised finish','a finish you recommend'],
        ['Fitting','supply and fit','supply only']
      ],
      summary:(town,[item,width,finish,fit])=>'Could you quote for '+item+' in '+town+' with '+finish+' ('+fit+')? '+(width==='unsure'?'I need help measuring the opening.':'The opening is about '+width+' wide.')
    },
    joinery: {
      town:'Edinburgh', brand:'Oakline Joinery', region:'Edinburgh & the Lothians',
      title:'Storage that fits your space.',
      copy:'Make use of an awkward alcove or a full wall. Choose a style and tell us how much space you have.',
      image:'Illustration of fitted timber shelves and cupboards in a sunlit living room',
      note:'A joiner can see the type of unit, available width and finish before arranging a visit.',
      questions:[
        ['What would you like built?','a fitted bookcase','a wardrobe','a media unit','a window seat'],
        ['Space available','2.4 m','1.5 m','3 m','4 m','unsure'],
        ['Finish','natural oak','painted timber','a finish to match the room']
      ],
      summary:(town,[item,width,finish])=>'Could you quote for '+item+' in '+finish+' in '+town+'? '+(width==='unsure'?'I need help measuring the space.':'The space is roughly '+width+' wide.')
    },
    roofing: {
      town:'Stirling', brand:'Ridge & Slate', region:'Stirling & the Forth Valley',
      title:'Roof repairs across Stirling.',
      copy:'Tell us what you’ve noticed from inside your home or at ground level. We’ll use that to plan a visit.',
      image:'Illustration of a slate roof with dormer windows and a brick chimney',
      note:'Property type, roof covering and a short description help a roofer prepare for an enquiry.',
      questions:[
        ['Property','a semi-detached house','a bungalow','a terraced house','a tenement flat'],
        ['Roof covering','slate','tiles','a flat roof','unsure'],
        ['What have you noticed?','a damp patch on the ceiling','a leaking gutter','storm damage','water coming in']
      ],
      summary:(town,[house,roof,issue])=>'I’ve noticed '+issue+' at '+house+' in '+town+'. '+(roof==='unsure'?'I’m unsure of the roof type.':roof==='a flat roof'?'It has a flat roof.':'The roof is covered with '+roof+'.')+' Could you arrange a visit?'
    },
    decorating: {
      town:'Livingston', brand:'Quiet Colour', region:'Livingston & West Lothian',
      title:'A fresh finish for your home.',
      copy:'From the first coat to the last bit of woodwork, tell us which rooms need attention and what you have in mind.',
      image:'Illustration of a freshly painted terracotta room with wall panelling, a picture and a plant',
      note:'Room type, surfaces and preparation work give a decorator a clearer picture of the job.',
      questions:[
        ['Which room?','living room','bedroom','kitchen','hallway'],
        ['What needs painting?','the walls and ceiling','the walls','the woodwork','the walls, ceiling and woodwork'],
        ['Preparation','small cracks to fill','wallpaper to strip','fresh plaster','no obvious repairs']
      ],
      summary:(town,[room,surfaces,prep])=>'Could you quote for painting '+surfaces+' in my '+room+' in '+town+'? There '+(prep==='small cracks to fill'||prep==='no obvious repairs'?'are ':'is ')+prep+'.'
    }
  };
  const demo = el('quote-demo');
  const buttons = [...document.querySelectorAll('[data-preview]')];
  const editor=el('personalise');
  const nameBox=el('preview-name');
  const townBox=el('preview-town');
  const next=el('preview-next');
  const originalNext=next.textContent;
  const originalAsk=el('q-go').textContent;
  let active, keyNow;
  const town=()=>townBox.value.trim()||active.town;
  const personalised=()=>!!(nameBox.value.trim()||townBox.value.trim());
  function paint(){
    el('trade-name').textContent=nameBox.value.trim()||active.brand;
    el('trade-location').textContent=townBox.value.trim()||active.region;
    el('trade-title').textContent=keyNow==='roofing' && townBox.value.trim() ? 'Roof repairs in '+town()+'.' : active.title;
    const custom=personalised();
    next.textContent=custom?'Use this preview in my message →':originalNext;
    el('q-go').textContent=custom?'Draft a message about my website':originalAsk;
    for(const link of [next,el('q-go')]) link.setAttribute('href',custom?'#message-helper':'#enquiry');
    updateExample();
  }
  function show(key){
    if (!Object.prototype.hasOwnProperty.call(examples,key)) key='metalwork';
    keyNow=key;
    active=examples[key];
    el('trade-site').dataset.skin=key;
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.preview===key));
    nameBox.placeholder='e.g. '+active.brand;
    townBox.placeholder='e.g. '+active.town;
    el('trade-copy').textContent=active.copy;
    el('trade-explain').textContent=active.note;
    el('trade-image').alt=active.image;
    el('trade-image').src='/assets/'+key+'.svg';
    const box=el('questions');
    box.replaceChildren();
    for(const [question, ...options] of active.questions) {
      const label=document.createElement('label');
      label.textContent=question;
      const select=document.createElement('select');
      for(const choice of options) select.add(new Option(choice.charAt(0).toUpperCase()+choice.slice(1),choice));
      label.append(select);
      box.append(label);
    }
    paint();
  }
  function updateExample(){
    el('q-response').textContent=active.summary(town(),[...el('questions').querySelectorAll('select')].map(s=>s.value));
  }
  buttons.forEach(button=>button.addEventListener('click',()=>show(button.dataset.preview)));
  el('questions').addEventListener('change',updateExample);
  el('open-quote').addEventListener('click',()=>{ demo.showModal();demo.scrollTop=0; });
  el('q-close').addEventListener('click',()=>demo.close());
  editor.hidden=false;
  for(const input of [nameBox,townBox]){
    input.addEventListener('input',paint);
    input.addEventListener('keydown',e=>{
      if(e.key==='Enter'&&!e.isComposing){e.preventDefault();finishPreview();}
    });
  }
  function finishPreview(){
    editor.open=false;
    const panel=el('trade-site');
    panel.focus({preventScroll:true});
    panel.scrollIntoView({block:'start'});
  }
  el('see-preview').addEventListener('click',finishPreview);
  const applied={};
  function usePreviewValues(name,trade,town){
    for(const [key,value] of Object.entries({'brief-name':name,trade,area:town})){
      const field=el(key);
      // Preserve manual edits when trying another example or resetting the preview.
      if(!field.value.trim() || field.value===applied[key]){
        field.value=value;
        applied[key]=value;
      }
    }
    build();
  }
  el('clear-preview').addEventListener('click',()=>{
    nameBox.value='';
    townBox.value='';
    paint();
    usePreviewValues('','','');
    nameBox.focus();
  });
  function prepare(){
    if(demo.open)demo.close();
    if(!personalised())return;
    el('message-helper').open=true;
    usePreviewValues(nameBox.value.trim(),keyNow,townBox.value.trim());
  }
  el('q-go').addEventListener('click',prepare);
  next.addEventListener('click',prepare);
  show(new URLSearchParams(location.search).get('demo'));
  const draft = el('brief-text');
  const emailLink = el('email-request');
  // Hand the text to the visitor’s mail app only on request. Keep it out of
  // link attributes, analytics and the website URL while they are typing.
  el('email-brief').addEventListener('click', () => {
    const body = encodeURIComponent(draft.textContent);
    status.textContent = 'Send the draft in your email app. If it didn’t open, copy the message and email hello@kilnandcode.co.uk.';
    window.location.assign(emailLink.href + '&body=' + body);
  });
  const status = el('copy-status');
  const hint=status.textContent;
  function build(){
    const [brand,trade,area,job]=['brief-name','trade','area','job'].map(id=>el(id).value.trim());
    draft.textContent='Hi Kiln & Code, could I see a free homepage mock-up for '+(brand||'my business')+'?'+(trade?' We work in '+trade+'.':'')+(area?' We cover '+area+'.':'')+(job?' We’d like more enquiries about '+job+'.':'');
    status.textContent=hint;
  }
  ['brief-name','trade','area','job'].forEach(id=>el(id).addEventListener('input',build));
  el('copy-brief').addEventListener('click',async()=>{
    try{
      await navigator.clipboard.writeText(draft.textContent);
      status.textContent='Copied. Paste your draft into a private Facebook message or an email to hello@kilnandcode.co.uk.';
    }catch{
      const range=document.createRange();
      range.selectNodeContents(draft);
      const selection=window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent='Select Copy on your device, then paste the draft into an email or private Facebook message.';
    }
  });
  build();
  el('message-helper').hidden=false;
})();
