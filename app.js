(() => {
  "use strict";

  const MAX = {cat1:75,cat2:75,quizzes:50,labInternal:75,model:25,eseTheory:100,eseLab:100};
  const PROFILES = {
    "1-0-6-5":{L:1,T:0,P:6,C:5,theoryWeight:0,labWeight:50},
    "1-0-4-3":{L:1,T:0,P:4,C:3,theoryWeight:0,labWeight:50},
    "1-0-2-2":{L:1,T:0,P:2,C:2,theoryWeight:0,labWeight:50},
    "2-0-2-3":{L:2,T:0,P:2,C:3,theoryWeight:25,labWeight:25},
    "2-0-4-4":{L:2,T:0,P:4,C:4,theoryWeight:15,labWeight:35},
    "3-0-2-4":{L:3,T:0,P:2,C:4,theoryWeight:35,labWeight:15},
    "3-0-4-5":{L:3,T:0,P:4,C:5,theoryWeight:35,labWeight:15}
  };
  const LABELS = {
    cat1:["CAT 1","Internal assessment"],
    cat2:["CAT 2","Internal assessment"],
    quizzes:["Quiz","Internal assessment"],
    labInternal:["Lab Internal","Lab internal assessment"],
    model:["Model Exam","Lab internal assessment"],
    eseTheory:["End Semester Theory","End-semester examination"],
    eseLab:["End Semester Lab","End-semester examination"]
  };
  const SUBJECTS = [
    {semester:"I",code:"HS23111",name:"Technical Communication I",credits:2,L:2,T:2,P:0,C:2},
    {semester:"I",code:"MA23116",name:"Mathematical Foundations for AI",credits:4,L:3,T:1,P:0,C:4},
    {semester:"I",code:"GE23117",name:"Heritage of Tamils",credits:1,L:1,T:0,P:0,C:1},
    {semester:"I",code:"PH23132",name:"Physics for Information Science",credits:4,L:3,T:0,P:2,C:4},
    {semester:"I",code:"GE23131",name:"Programming using C",credits:4,L:1,T:0,P:6,C:4,subjectType:"lablot"},
    {semester:"I",code:"EE23133",name:"Basic Electrical and Electronics Engineering",credits:4,L:3,T:0,P:2,C:4},
    {semester:"II",code:"MA23214",name:"Probability and Inferential Statistics",credits:4,L:3,T:1,P:0,C:4},
    {semester:"II",code:"GE23217",name:"Tamils and Technology",credits:1,L:1,T:0,P:0,C:1},
    {semester:"II",code:"GE23111",name:"Engineering Graphics",credits:4,L:2,T:0,P:4,C:4},
    {semester:"II",code:"IT23231",name:"Digital Principles and Computer Architecture",credits:4,L:3,T:0,P:2,C:4},
    {semester:"II",code:"CS23231",name:"Data Structures",credits:5,L:3,T:0,P:4,C:5},
    {semester:"III",code:"MA23313",name:"Discrete Mathematics for AI",credits:4,L:3,T:1,P:0,C:4},
    {semester:"III",code:"AI23231",name:"Principles of Artificial Intelligence",credits:4,L:3,T:0,P:2,C:4},
    {semester:"III",code:"CS23331",name:"Design and Analysis of Algorithms",credits:4,L:3,T:0,P:2,C:4},
    {semester:"III",code:"CS23332",name:"Database Management Systems",credits:5,L:3,T:0,P:4,C:5,subjectType:"lablot"},
    {semester:"III",code:"CS23333",name:"Object Oriented Programming Using JAVA",credits:4,L:1,T:0,P:6,C:4,subjectType:"lablot"},
    {semester:"IV",code:"MA23434",name:"Optimization Techniques for AI",credits:4,L:3,T:0,P:2,C:4},
    {semester:"IV",code:"AI23331",name:"Fundamentals of Machine Learning",credits:4,L:3,T:0,P:2,C:4},
    {semester:"IV",code:"AI23431",name:"Web Technology and Mobile Application",credits:3,L:1,T:0,P:4,C:3,subjectType:"lablot"},
    {semester:"IV",code:"AD23431",name:"Statistical Analysis and Computing",credits:3,L:2,T:0,P:2,C:3},
    {semester:"IV",code:"CS23431",name:"Operating Systems",credits:5,L:3,T:0,P:4,C:5},
    {semester:"IV",code:"CS23432",name:"Software Construction",credits:4,L:3,T:0,P:2,C:4},
    {semester:"V",code:"AD23531",name:"Big Data Architecture",credits:4,L:3,T:0,P:2,C:4},
    {semester:"V",code:"AD23532",name:"Principles of Data Science",credits:4,L:2,T:0,P:4,C:4},
    {semester:"V",code:"AI23531",name:"Deep Learning",credits:4,L:3,T:0,P:2,C:4},
    {semester:"V",code:"CS23532",name:"Computer Networks",credits:5,L:3,T:0,P:4,C:5},
    {semester:"VI",code:"AD23631",name:"Data Privacy and Security",credits:4,L:3,T:0,P:2,C:4},
    {semester:"VI",code:"AD23632",name:"Framework for Data and Visual Analytics",credits:4,L:3,T:0,P:2,C:4},
    {semester:"VI",code:"AD23633",name:"Generative AI",credits:3,L:2,T:0,P:2,C:3},
    {semester:"VII",code:"AD23731",name:"Foundations of Agentic AI",credits:3,L:1,T:0,P:4,C:3},
    {semester:"VII",code:"CS23633",name:"Cloud Computing",credits:3,L:2,T:0,P:2,C:3},
    {semester:"I",code:"GE23123",name:"Engineering Practices: Electrical, Electronics and Computer Systems",credits:2,L:0,T:0,P:4,C:2,subjectType:"lab"},
    {semester:"II",code:"HS23221",name:"Technical Communication II",credits:1,L:0,T:0,P:2,C:1,subjectType:"lab"},
    {semester:"II",code:"HS23222",name:"English for Professional Competence",credits:1,L:0,T:0,P:2,C:1,subjectType:"lab"},
    {semester:"II",code:"CS23221",name:"Python Programming Lab",credits:2,L:0,T:0,P:4,C:2,subjectType:"lablot"},
    {semester:"IV",code:"GE23421",name:"Soft Skills I",credits:1,L:0,T:0,P:2,C:1,subjectType:"lab"},
    {semester:"V",code:"GE23521",name:"Soft Skills II",credits:1,L:0,T:0,P:2,C:1,subjectType:"lab"},
    {semester:"VI",code:"GE23627",name:"Design Thinking and Innovation",credits:2,L:0,T:0,P:4,C:2,subjectType:"lab"},
    {semester:"VI",code:"GE23621",name:"Problem Solving Techniques",credits:1,L:0,T:0,P:2,C:1,subjectType:"lab"},
    {semester:"VI",code:"AD23621",name:"Internship",credits:3,L:0,T:0,P:6,C:3,subjectType:"lab"},
    {semester:"VII",code:"AD23722",name:"Project Phase I",credits:4,L:0,T:0,P:8,C:4,subjectType:"lab"},
    {semester:"VIII",code:"AD23822",name:"Project Phase II",credits:4,L:0,T:0,P:8,C:4,subjectType:"lab"}
  ];
  const GPA_SUBJECTS = [
    ...SUBJECTS.map(subject=>({...subject,id:subject.code})),
    {id:"GE23123",semester:"I",code:"GE23123",name:"Engineering Practices: Electrical, Electronics and Computer Systems",credits:2},
    {id:"MC23111",semester:"I",code:"MC23111",name:"Indian Constitution and Freedom Movement",credits:0},
    {id:"HS23221-HS23222",semester:"II",code:"HS23221 / HS23222",name:"Technical Communication II / English for Professional Competence",credits:1},
    {id:"CS23221",semester:"II",code:"CS23221",name:"Python Programming Lab",credits:2},
    {id:"MC23112",semester:"III",code:"MC23112",name:"Environmental Science and Engineering",credits:0},
    {id:"GE23421",semester:"IV",code:"GE23421",name:"Soft Skills I",credits:1},
    {id:"pe-v-i",semester:"V",code:"",name:"Professional Elective I",credits:3},
    {id:"pe-v-ii",semester:"V",code:"",name:"Professional Elective II",credits:3},
    {id:"GE23521",semester:"V",code:"GE23521",name:"Soft Skills II",credits:1},
    {id:"pe-vi-iii",semester:"VI",code:"",name:"Professional Elective III",credits:3},
    {id:"oe-vi-i",semester:"VI",code:"",name:"Open Elective I",credits:3},
    {id:"GE23627",semester:"VI",code:"GE23627",name:"Design Thinking and Innovation",credits:2},
    {id:"GE23621",semester:"VI",code:"GE23621",name:"Problem Solving Techniques",credits:1},
    {id:"AD23621",semester:"VI",code:"AD23621",name:"Internship",credits:3},
    {id:"pe-vii-iv",semester:"VII",code:"",name:"Professional Elective IV",credits:3},
    {id:"pe-vii-v",semester:"VII",code:"",name:"Professional Elective V",credits:3},
    {id:"oe-vii-ii",semester:"VII",code:"",name:"Open Elective II",credits:3},
    {id:"AD23722",semester:"VII",code:"AD23722",name:"Project Phase I",credits:4},
    {id:"pe-viii-vi",semester:"VIII",code:"",name:"Professional Elective VI",credits:3},
    {id:"AD23822",semester:"VIII",code:"AD23822",name:"Project Phase II",credits:4}
  ];
  const TARGETS = {"S":91,"A+":81,A:71,"B+":66,B:61,"C+":56,C:50};
  const GRADES = ["S","A+","A","B+","B","C+","C","U"];
  const REC_GRADE_POINTS = Object.freeze({S:"10","A+":"9",A:"8","B+":"7",B:"6.5","C+":"6",C:"5",U:"0"});
  const state = {profileId:"",subjectType:"",marks:{},absent:false,invalid:new Set(),customWeightProfileKey:"",customWeights:{}};
  const gpa = {
    points:{...REC_GRADE_POINTS},
    scaleMax:"10",
    courses:[{subjectId:"",name:"",grade:"",credits:""}],
    previousGpa:"",
    previousCredits:""
  };
  let activeTab="calculator";
  const numberFormat = value => Number(value).toFixed(2);
  const $ = selector => document.querySelector(selector);
  const currentMarks = () => state.marks;
  const isAbsent = () => state.absent;
  const esc = value => String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));

  function gradeFor(total) {
    if(total>=91)return "S";
    if(total>=81)return "A+";
    if(total>=71)return "A";
    if(total>=66)return "B+";
    if(total>=61)return "B";
    if(total>=56)return "C+";
    if(total>=50)return "C";
    return "U";
  }
  function componentKeysForCredit(credits, practical=0) {
    if(credits===0)return ["cat1","cat2","quizzes"];
    if(practical===0)return ["cat1","cat2","quizzes","eseTheory"];
    if(credits===1)return ["cat1","quizzes","eseLab"];
    return ["cat1","cat2","quizzes","labInternal","model","eseTheory","eseLab"];
  }
  function componentKeysForProfile(profile) {
    if(!profile)return [];
    if(profile.zeroCredit)return ["cat1","cat2","quizzes"];
    if(profile.subjectType==="lab")return ["labInternal","model","eseLab"];
    if(profile.subjectType==="lablot")return ["cat1","cat2","quizzes","labInternal","model","eseLab"];
    if(profile.P===0||profile.practical===0)return ["cat1","cat2","quizzes","eseTheory"];
    if(profile.C===1)return ["cat1","quizzes","eseLab"];
    return ["cat1","cat2","quizzes","labInternal","model","eseTheory","eseLab"];
  }
  function defaultCustomWeights(profile) {
    if(profile.C===0)return {cat1:37.5,cat2:37.5,quizzes:25};
    if(profile.C===1)return {cat1:37.5,quizzes:12.5,eseLab:50};
    if(profile.P===0)return {cat1:15,cat2:15,quizzes:10,eseTheory:60};
    const preset=PROFILES[`${profile.L}-${profile.T}-${profile.P}-${profile.C}`];
    return {cat1:9.375,cat2:9.375,quizzes:6.25,labInternal:18.75,model:6.25,eseTheory:preset?.theoryWeight??25,eseLab:preset?.labWeight??25};
  }
  function customBaseProfile() {
    const read=key=>document.querySelector(`[data-ltpc="${key}"]`).value;
    if(["L","T","P","C"].some(key=>read(key)===""))return null;
    const profile={L:Number(read("L")),T:Number(read("T")),P:Number(read("P")),C:Number(read("C"))};
    if(Object.values(profile).some(value=>!Number.isFinite(value)||value<0)||![profile.L,profile.T,profile.P,profile.C].every(Number.isInteger))return null;
    const key=`${profile.L}-${profile.T}-${profile.P}-${profile.C}`;
    if(state.customWeightProfileKey!==key) {
      state.customWeightProfileKey=key;
      state.customWeights=defaultCustomWeights(profile);
    }
    return {...profile,custom:true,zeroCredit:profile.C===0,weights:{...state.customWeights}};
  }
  function componentWeights(profile) {
    if(profile.custom)return profile.weights;
    if(profile.subjectType==="lab")return {labInternal:37.5,model:12.5,eseLab:50,cat1:0,cat2:0,quizzes:0,eseTheory:0};
    if(profile.subjectType==="lablot")return {cat1:9.375,cat2:9.375,quizzes:6.25,labInternal:18.75,model:6.25,eseTheory:0,eseLab:50};
    if(profile.P===0)return {cat1:15,cat2:15,quizzes:10,eseTheory:60,eseLab:0};
    if(profile.C===1)return {cat1:37.5,cat2:0,quizzes:12.5,labInternal:0,model:0,eseTheory:0,eseLab:50};
    return {
      cat1:9.375,
      cat2:9.375,
      quizzes:6.25,
      labInternal:18.75,
      model:6.25,
      eseTheory:profile.theoryWeight,
      eseLab:profile.labWeight
    };
  }
  function internalComponentKeys(profile) {
    if(profile.subjectType==="lab")return ["labInternal","model"];
    if(profile.subjectType==="lablot")return ["cat1","cat2","quizzes","labInternal","model"];
    if(profile.P===0||profile.practical===0)return ["cat1","cat2","quizzes"];
    if(profile.C===1)return ["cat1","quizzes"];
    return ["cat1","cat2","quizzes","labInternal","model"];
  }
  function weightTotalText(weights,keys) {
    const values=keys.map(key=>weights[key]);
    if(values.some(value=>value===""||!Number.isFinite(Number(value))))return "Active weights: incomplete";
    return `Active weights: ${numberFormat(values.reduce((sum,value)=>sum+Number(value),0))}% / 100%`;
  }
  function selectedProfile() {
    if(state.subjectType==="ZCP"||state.profileId==="ZCP")return {L:0,T:0,P:0,C:0,theoryWeight:0,labWeight:0,zeroCredit:true};
    if(state.subjectType==="theory")return {L:0,T:0,P:0,C:0,theoryWeight:60,labWeight:0,subjectType:"theory"};
    if(state.subjectType==="lab")return {L:0,T:0,P:0,C:0,theoryWeight:0,labWeight:50,subjectType:"lab"};
    if(state.subjectType==="lablot")return {L:0,T:0,P:0,C:0,theoryWeight:0,labWeight:50,subjectType:"lablot"};
    if(state.subjectType!=="lot")return null;
    if(state.profileId!=="custom")return PROFILES[state.profileId]||null;
    const base=customBaseProfile();
    if(!base)return null;
    const keys=componentKeysForProfile(base),weights={};
    for(const key of keys) {
      const value=state.customWeights[key];
      if(value===""||!Number.isFinite(Number(value))||Number(value)<0||Number(value)>100)return null;
      weights[key]=Number(value);
    }
    if(Math.abs(Object.values(weights).reduce((sum,value)=>sum+value,0)-100)>1e-8)return null;
    const theoryWeight=weights.eseTheory||0,labWeight=weights.eseLab||0;
    const internalWeight=internalComponentKeys(base).reduce((sum,key)=>sum+(weights[key]||0),0);
    const eseWeight=theoryWeight+labWeight;
    return {...base,weights,theoryWeight,labWeight,internalWeight,eseWeight};
  }
  function profileLabel(profile=selectedProfile()) {
    if(profile?.subjectType==="lab")return "Lab only";
    if(profile?.subjectType==="lablot")return "Lab only";
    if(profile?.subjectType==="theory")return "Theory";
    if(profile?.zeroCredit)return profile.custom?`L${profile.L} · T${profile.T} · P${profile.P} · C0 · Zero credit`:"Zero Credit Paper (ZCP)";
    if(!profile)return "Custom LTPC profile";
    return `L${profile.L} · T${profile.T} · P${profile.P} · C${profile.C}`;
  }
  function fieldKeys(profile=selectedProfile()) {
    if(!profile)return [];
    const keys=componentKeysForProfile(profile);
    return keys.filter(key=>!key.startsWith("ese")||componentWeights(profile)[key]>0);
  }
  function calculate(marks,profile) {
    const value=key=>Number(marks[key]||0);
    if(profile.zeroCredit&&!profile.custom) {
      const assessment=value("cat1")+value("cat2")+value("quizzes");
      return {assessment,internal:assessment/2,external:0,endTheory:0,endLab:0,total:assessment/2};
    }
    const weights=componentWeights(profile);
    const internal=internalComponentKeys(profile).reduce((sum,key)=>sum+value(key)/MAX[key]*weights[key],0);
    const endTheory=value("eseTheory")/100*(weights.eseTheory||0);
    const endLab=value("eseLab")/100*(weights.eseLab||0);
    const external=endTheory+endLab;
    const assessment=value("cat1")+value("cat2")+value("quizzes");
    return {assessment,internal,external,endTheory,endLab,total:internal+external};
  }
  function renderFields() {
    const profile=selectedProfile();
    const baseProfile=state.profileId==="custom"?customBaseProfile():profile;
    const fieldProfile=profile||baseProfile;
    $("#absent").checked=isAbsent();
    const weights=fieldProfile?componentWeights(fieldProfile):{};
    const internalKeys=fieldProfile?internalComponentKeys(fieldProfile):[];
    const eseKeys=fieldProfile?fieldKeys(fieldProfile).filter(key=>key.startsWith("ese")):[];
    const displayedInternalWeight=internalKeys.reduce((sum,key)=>sum+(weights[key]||0),0);
    const displayedEseWeight=(weights.eseTheory||0)+(weights.eseLab||0);
    const weightHint=keys=>keys.map(key=>`${LABELS[key][0]} ${weights[key]}%`).join(" + ");
    const groups=!fieldProfile?[]:fieldProfile.zeroCredit?[
      {title:"Zero credit paper assessment",hint:fieldProfile.custom?weightHint(internalKeys):"CAT 1 (75) + CAT 2 (75) + quiz (50) · 200 marks",fields:internalKeys,weightGroup:fieldProfile.custom?"internal":""}
    ]:[
      {title:"Internal assessment",hint:fieldProfile.custom
        ?weightHint(internalKeys)
        :fieldProfile.subjectType==="lab"
          ?"Lab Internal (75 marks) + Model (25 marks) · 50% of final mark" 
          :fieldProfile.subjectType==="lablot"
            ?"2 CATs (75 each) + 1 quiz (50) · 25% + Lab Internal (75) + Model (25) · 25%"
          :fieldProfile.P===0
            ?"2 CATs (75%) + 1 quiz (25%) · 40% of final mark"
            :fieldProfile.C===1
              ?"1 CAT (75%) + 1 quiz (25%) · 50% of final mark"
              :"Theory: 2 CATs (75 each) + 1 quiz (50) · 25% + Lab: internal (75) + model (25) · 25%",fields:internalKeys,weightGroup:fieldProfile.custom?"internal":""},
      {title:"End-semester examination",hint:fieldProfile.subjectType==="lab"||fieldProfile.subjectType==="lablot"?"Lab ESE 50%":`Theory ${weights.eseTheory||0}% + Lab ${weights.eseLab||0}%`,fields:eseKeys,weightGroup:fieldProfile.custom?"ese":""}
    ].filter(group=>group.fields.length);
    $("#assessment-fields").innerHTML=groups.map(group=>`
      <section class="assessment-group">
        <div class="group-heading"><strong>${group.title}</strong><span ${group.weightGroup?`data-weight-group="${group.weightGroup}"`:""}>${group.hint}</span></div>
        <div class="mark-grid">${group.fields.map(key=>`
          <label class="mark-field" for="mark-${key}">
            <span class="mark-label">${LABELS[key][0]}<small>MAX ${MAX[key]}</small></span>
            <span class="mark-entry"><input id="mark-${key}" type="number" min="0" max="${MAX[key]}" step="0.01" inputmode="decimal" placeholder="—" value="${currentMarks()[key]??""}" data-mark="${key}" ${isAbsent()?"disabled":""} aria-describedby="error-${key}"><span>/${MAX[key]}</span></span>
            <small class="field-error" id="error-${key}" aria-live="polite"></small>
          </label>`).join("")}</div>
      </section>`).join("");
    const custom=state.profileId==="custom";
    $("#custom-profile-fields").hidden=!custom;
    const weightFields=$("#custom-weight-fields");
    const weightNames={cat1:"CAT 1",cat2:"CAT 2",quizzes:"Quiz",labInternal:"Lab Internal",model:"Model",eseTheory:"Theory ESE",eseLab:"Lab ESE"};
    weightFields.innerHTML=custom
      ?baseProfile
        ?componentKeysForProfile(baseProfile).map(key=>`<label>${weightNames[key]} %<input type="number" min="0" max="100" step="0.01" value="${esc(state.customWeights[key]??"")}" data-custom-weight="${key}" aria-label="${weightNames[key]} weight percent"></label>`).join("")
        :'<p class="custom-weight-prompt">Enter L, T, P, and C above to display the applicable component weight fields.</p>'
      :"";
    $("#custom-weight-total").textContent=custom&&baseProfile?weightTotalText(state.customWeights,componentKeysForProfile(baseProfile)):"Enter whole-number L/T/P/C values to set component weights.";
    const profileValid=Boolean(profile);
    $("#type-description").textContent=profile?.zeroCredit
      ?profile.custom?`${profileLabel(profile)} · component weights total 100%; no ESE applies.`:"Zero credit paper · CAT 1 + CAT 2 + quiz /200, converted to a final mark /100; no ESE applies."
      :profileValid
      ?profile.custom
        ?`${profileLabel(profile)} · component weights total 100%.`
        :profile.subjectType==="lab"
          ?"Lab only · Lab Internal (75 marks) + Model (25 marks) internally, with 50% external lab assessment"
          :profile.subjectType==="lablot"
            ?"Lab only · CAT/quiz and lab internal/model assessment internally (50%), with 50% external lab assessment"
          :profile.P===0
            ?`${profileLabel(profile)} · Internal 40% + External 60% theory · Final mark /100`
            :`${profileLabel(profile)} · Internal 50% + ESE ${profile.theoryWeight}% theory and ${profile.labWeight}% lab · Final mark /100`
      :custom?baseProfile?"Set active component weights to total 100%.":"Enter whole-number L/T/P/C values to configure weights.":"Select a subject type.";
    $("#internal-label").textContent=fieldProfile?.zeroCredit&&!fieldProfile.custom?"Assessment marks /200":`Internal contribution /${profile?.internalWeight??(fieldProfile?displayedInternalWeight:50)}`;
    $("#external-label").textContent=fieldProfile?.zeroCredit&&!fieldProfile.custom?"Converted marks /100":`End-semester contribution /${profile?.eseWeight??(fieldProfile?displayedEseWeight:50)}`;
    $("#scale-description").textContent=fieldProfile&&(fieldProfile.zeroCredit||displayedEseWeight===0)
      ?"Your grade is based on the final mark; no ESE minimum applies."
      :"Your final mark is out of 100; ESE marks below 45 / 100 result in U.";
    $("#u-grade-note").textContent=fieldProfile&&(fieldProfile.zeroCredit||displayedEseWeight===0)?"Below 50":"Below 50 or ESE below 45";
  }
  function renderSubjectOptions(semester="all",selected="") {
    const picker=$("#subject-picker");
    const available=SUBJECTS.filter(subject=>semester==="all"||subject.semester===semester);
    const semesterOrder=["I","II","III","IV","V","VI","VII","VIII"];
    const groups=semesterOrder.map(term=>{
      const subjects=available.filter(subject=>subject.semester===term);
      if(!subjects.length)return "";
      return `<optgroup label="Semester ${term}">${subjects.map(subject=>`<option value="${subject.code}">${subject.code} · ${esc(subject.name)}</option>`).join("")}</optgroup>`;
    }).join("");
    picker.innerHTML=`<option value="">Choose a subject</option>${groups}<option value="__manual__">Other — enter a subject name</option>`;
    picker.value=Array.from(picker.options).some(option=>option.value===selected)?selected:"";
  }
  function updateSelectedSubject() {
    const picker=$("#subject-picker"),manual=$("#subject-name"),isManual=picker.value==="__manual__";
    manual.hidden=!isManual;
    if(isManual){manual.focus();renderResult();return;}
    manual.value="";
    const subject=SUBJECTS.find(item=>item.code===picker.value);
    if(subject) {
      const key=`${subject.L}-${subject.T}-${subject.P}-${subject.C}`;
      const type=subject.subjectType==="lablot"?"lablot":subject.subjectType==="lab"?"lab":subject.P===0?"theory":"lot";
      state.subjectType=type;
      $("#subject-type").value=type==="lablot"?"lab":type;
      $("#ltpc-profile").hidden=type==="lot"?false:true;
      if(type==="lot") {
        state.profileId=PROFILES[key]?key:"custom";
        $("#ltpc-profile").value=PROFILES[key]?key:"";
      } else {
        state.profileId="";
        $("#ltpc-profile").value="";
      }
    }
    renderFields();
    renderResult();
  }
  function subjectLabel() {
    const picker=$("#subject-picker");
    if(picker.value==="__manual__")return $("#subject-name").value.trim();
    const selected=picker.selectedOptions[0];
    return selected?.value?selected.textContent:"";
  }
  function showResult(grade,total,internal,external,caption,message,progress=true) {
    const gradeNode=$("#grade-value");
    gradeNode.textContent=grade;
    gradeNode.className=`grade-value ${grade==="—"?"grade-empty":`grade-${grade.toLowerCase().replace("+","plus")}`}`;
    $("#grade-caption").textContent=caption;
    $("#total-value").textContent=total;
    $("#internal-value").textContent=internal;
    $("#external-value").textContent=external;
    $("#result-message").textContent=message;
    $("#total-bar").style.width=progress?`${Math.max(0,Math.min(100,Number(total)||0))}%`:"0%";
    const student=$("#student-name").value.trim(),subject=subjectLabel();
    $("#result-context").textContent=[student||"Your result",subject].filter(Boolean).join(" · ");
  }
  function renderResult() {
    const profile=selectedProfile();
    const visibleFields=fieldKeys(profile);
    if(!profile) {
      showResult("—","—","—","—","Configure LTPC profile","Enter valid L/T/P/C values and component weights that total 100%.",false);
      renderTargetPlan();
      return;
    }
    if(state.invalid.size) {
      showResult("—","—","—","—","Fix invalid marks","One or more marks are outside the allowed range. Correct the highlighted field(s).",false);
      renderTargetPlan();
      return;
    }
    if(isAbsent()) {
      showResult("U","0.00","0.00","0.00","Absent","An absent assessment is shown as U (Fail).");
      renderTargetPlan();
      return;
    }
    if(!visibleFields.some(key=>currentMarks()[key]!==undefined&&currentMarks()[key]!=="")) {
      showResult("—","—","—","—","Enter marks to calculate","Add your assessment marks to see your result.",false);
      renderTargetPlan();
      return;
    }
    const result=calculate(currentMarks(),profile);
    const eseFields=visibleFields.filter(key=>key.startsWith("ese"));
    const eseMinimumMet=profile.zeroCredit||eseFields.every(key=>Number(currentMarks()[key]||0)>=45);
    const grade=eseMinimumMet?gradeFor(result.total):"U",total=numberFormat(result.total);
    const legacyZeroCredit=profile.zeroCredit&&!profile.custom;
    const internal=numberFormat(legacyZeroCredit?result.assessment:result.internal);
    const external=numberFormat(legacyZeroCredit?result.total:result.external);
    const caption=!eseMinimumMet?"ESE minimum not met":grade==="U"?"Below the passing mark":"Your calculated grade";
    const message=legacyZeroCredit
      ?`CAT 1 + CAT 2 + quiz = ${numberFormat(result.assessment)} / 200; divided by 2, this gives ${total} / 100 and grade ${grade}.`
      :!eseMinimumMet
      ?"Each applicable end-semester exam mark must be at least 45 / 100; a lower or missing mark results in U."
      :grade==="U"?"A total below 50 receives a U grade.":`A final mark of ${total} earns grade ${grade}.`;
    showResult(grade,total,internal,external,caption,message);
    $("#result-message").classList.remove("result-detail");
    renderTargetPlan();
  }
  function updateMark(input) {
    const key=input.dataset.mark,value=input.value===""?null:Number(input.value),error=$("#error-"+key);
    if(value!==null&&(!Number.isFinite(value)||value<0||value>MAX[key])) {
      state.invalid.add(key);
      input.setAttribute("aria-invalid","true");
      error.textContent=value<0?"Marks cannot be negative.":`Maximum for ${LABELS[key][0]} is ${MAX[key]}.`;
      renderResult();
      return;
    }
    state.invalid.delete(key);
    input.removeAttribute("aria-invalid");
    error.textContent="";
    if(value===null)delete currentMarks()[key];else currentMarks()[key]=value;
    renderResult();
  }
  function internalMarks() {
    const profile=selectedProfile();
    if(!profile)return {total:0,earned:false,max:50};
    if(profile.zeroCredit&&!profile.custom) {
      const keys=fieldKeys(profile);
      return {total:calculate(currentMarks(),profile).total,earned:keys.some(key=>currentMarks()[key]!==undefined&&currentMarks()[key]!==""),max:100};
    }
    const weights=componentWeights(profile),keys=internalComponentKeys(profile),internalWeight=keys.reduce((sum,key)=>sum+(weights[key]||0),0),weightedKeys=keys.filter(key=>weights[key]>0);
    return {
      total:calculate(currentMarks(),profile).internal,
      earned:internalWeight===0||weightedKeys.some(key=>currentMarks()[key]!==undefined&&currentMarks()[key]!==""),
      max:internalWeight
    };
  }
  function ceilToHundredth(value) {
    return Math.ceil(value*100-1e-8)/100;
  }
  function renderTargetPlan() {
    const targetContainer=$("#target-result");
    if(!targetContainer)return;
    const targetGrade=$("#target-grade").value,threshold=TARGETS[targetGrade],internal=internalMarks(),profile=selectedProfile();
    const label=profile?.zeroCredit?"Zero credit paper marks":"Internal assessment marks";
    if(state.invalid.size) {
      targetContainer.innerHTML='<div class="target-empty"><strong>Correct the highlighted mark first</strong><span>Target estimates update once all assessment marks are in range.</span></div>';
      return;
    }
    if(!profile) {
      targetContainer.innerHTML='<div class="target-empty"><strong>Configure your LTPC profile</strong><span>Set valid L/T/P/C values and component weights that total 100% before estimating a target.</span></div>';
      return;
    }
    if(isAbsent()) {
      targetContainer.innerHTML=`<div class="target-empty target-impossible"><strong>${esc(targetGrade)} is not reachable for an absent assessment</strong><span>This assessment is currently marked absent. Update the marks or absence status in the calculator to review a target.</span></div>`;
      return;
    }
    if(!internal.earned) {
      targetContainer.innerHTML=`<div class="target-empty"><strong>Enter your ${esc(label.toLowerCase())}</strong><span>Switch to the calculator and enter at least one internal assessment mark. End-semester marks are not used in this estimate.</span></div>`;
      return;
    }
    if(profile.zeroCredit&&!profile.custom) {
      const required=threshold*2,attainable=required<=200;
      const requirement=attainable
        ?`CAT 1 + CAT 2 + quiz must total at least ${numberFormat(required)} / 200 to reach ${threshold} / 100.`
        :`The target requires more than 200 combined marks across CAT 1, CAT 2, and the quiz.`;
      targetContainer.innerHTML=`<div class="target-metrics"><div><span>${esc(label)}</span><strong>${numberFormat(internal.total)} <small>/ ${internal.max}</small></strong></div><div><span>Target total</span><strong>${threshold.toFixed(2)} <small>/ 100 · ${esc(targetGrade)}</small></strong></div></div><div class="target-answer ${attainable?"target-attainable":"target-impossible"}"><span class="answer-icon">${attainable?"↗":"!"}</span><div><strong>${attainable?"Required combined marks":"Target not reachable"}</strong><p>${esc(requirement)}</p></div></div><div class="target-progress"><span>Converted marks</span><div><i style="width:${Math.min(100,internal.total/internal.max*100)}%"></i></div><strong>${Math.round(internal.total/internal.max*100)}%</strong></div>`;
      return;
    }
    if(profile.zeroCredit&&profile.custom) {
      const keys=componentKeysForCredit(0),weights=componentWeights(profile);
      const entered=keys.filter(key=>currentMarks()[key]!==undefined&&currentMarks()[key]!=="");
      const remaining=keys.filter(key=>!entered.includes(key));
      const earned=entered.reduce((sum,key)=>sum+Number(currentMarks()[key])/MAX[key]*weights[key],0);
      const remainingWeight=remaining.reduce((sum,key)=>sum+weights[key],0);
      const needed=threshold-earned;
      const attainable=needed<=0||remainingWeight>0&&needed<=remainingWeight;
      const requiredPercent=needed<=0?0:attainable?ceilToHundredth(needed/remainingWeight*100):0;
      const requirement=needed<=0
        ?`Your entered component marks already reach the ${targetGrade} threshold of ${threshold}.`
        :attainable
          ?`Aim for at least ${numberFormat(requiredPercent)}% of maximum on each unentered assessment component (equal-percentage estimate).`
          :"The target cannot be reached with the remaining component weights.";
      targetContainer.innerHTML=`<div class="target-metrics"><div><span>Weighted assessment marks</span><strong>${numberFormat(internal.total)} <small>/ 100</small></strong></div><div><span>Target total</span><strong>${threshold.toFixed(2)} <small>/ 100 · ${esc(targetGrade)}</small></strong></div></div><div class="target-answer ${attainable?"target-attainable":"target-impossible"}"><span class="answer-icon">${attainable?"↗":"!"}</span><div><strong>${attainable?"Required assessment marks":"Target not reachable"}</strong><p>${esc(requirement)}</p></div></div><div class="target-progress"><span>Weighted assessment</span><div><i style="width:${Math.min(100,internal.total)}%"></i></div><strong>${Math.round(internal.total)}%</strong></div>`;
      return;
    }
    const needed=threshold-internal.total;
    const eseWeight=profile.eseWeight??50;
    const share=eseWeight?needed/(eseWeight/100):Infinity;
    const maximum=100;
    const attainable=needed<=0||eseWeight>0&&share<=maximum;
    const score=needed<=0?45:Math.max(45,ceilToHundredth(share));
    let requirement;
    if(!attainable)requirement=eseWeight?`The target needs more than 100 / 100 in each applicable end-semester exam, even with equal scores.`:`No weight is assigned to ESE, so the target cannot be reached from the current internal contribution.`;
    else if(needed<=0)requirement=`Your internal marks already meet the ${targetGrade} threshold of ${threshold}.${eseWeight? " Applicable ESE marks must still be at least 45 / 100.":""}`;
    else if(profile.theoryWeight&&profile.labWeight)requirement=`Aim for at least ${numberFormat(score)} / 100 in ESE Theory and ESE Lab (equal-score estimate).`;
    else if(profile.theoryWeight)requirement=`Aim for at least ${numberFormat(score)} / 100 in End Semester Theory.`;
    else requirement=`Aim for at least ${numberFormat(score)} / 100 in End Semester Lab.`;
    const totalClass=attainable?"target-attainable":"target-impossible";
    const internalProgress=internal.max?Math.min(100,internal.total/internal.max*100):0;
    targetContainer.innerHTML=`<div class="target-metrics"><div><span>${esc(label)}</span><strong>${numberFormat(internal.total)} <small>/ ${numberFormat(internal.max)}</small></strong></div><div><span>Target total</span><strong>${threshold.toFixed(2)} <small>/ 100 · ${esc(targetGrade)}</small></strong></div></div><div class="target-answer ${totalClass}"><span class="answer-icon">${attainable?"↗":"!"}</span><div><strong>${attainable?"Your ESE target":"Target not reachable"}</strong><p>${esc(requirement)}</p></div></div><div class="target-progress"><span>Internal contribution</span><div><i style="width:${internalProgress}%"></i></div><strong>${Math.round(internalProgress)}%</strong></div>`;
  }
  function gpaSubjectOptions(course,index) {
    const semesterOrder=["I","II","III","IV","V","VI","VII","VIII"];
    const groups=semesterOrder.map(semester=>{
      const subjects=GPA_SUBJECTS.filter(subject=>subject.semester===semester);
      if(!subjects.length)return "";
      return `<optgroup label="Semester ${semester}">${subjects.map(subject=>{
        const code=subject.code?`${subject.code} · `:"";
        const creditLabel=subject.credits===1?"credit":"credits";
        const label=`${code}${subject.name} · ${subject.credits} ${creditLabel}`;
        return `<option value="${esc(subject.id)}" ${course.subjectId===subject.id?"selected":""}>${esc(label)}</option>`;
      }).join("")}</optgroup>`;
    }).join("");
    return `<label class="sr-only" for="course-subject-${index}">Subject for course ${index+1}</label><select id="course-subject-${index}" data-course="subject" data-index="${index}" aria-label="Choose a curriculum subject for course ${index+1}"><option value="" ${course.subjectId?"":"selected"}>Choose subject</option>${groups}<option value="__custom__" ${course.subjectId==="__custom__"?"selected":""}>Other — enter manually</option></select>`;
  }
  function gpaRow(course,index) {
    const selectedSubject=GPA_SUBJECTS.find(subject=>subject.id===course.subjectId);
    const nonCredit=course.credits!==""&&Number(course.credits)===0;
    const customName=course.subjectId==="__custom__"?`<label class="sr-only" for="course-name-${index}">Custom course name</label><input id="course-name-${index}" class="course-name" type="text" maxlength="70" placeholder="Enter course name" value="${esc(course.name)}" data-course="name" data-index="${index}">`:"";
    return `<div class="course-row" data-course-row="${index}"><div class="course-subject-fields">${gpaSubjectOptions(course,index)}${customName}</div><label class="sr-only" for="course-grade-${index}">Course grade</label><select id="course-grade-${index}" data-course="grade" data-index="${index}" ${nonCredit?"disabled":""}><option value="">Grade</option>${GRADES.map(grade=>`<option value="${grade}" ${course.grade===grade?"selected":""}>${grade}</option>`).join("")}</select><label class="sr-only" for="course-credits-${index}">Credits</label><span class="credit-input"><input id="course-credits-${index}" type="number" min="0" max="10" step="0.5" inputmode="decimal" placeholder="0" value="${esc(course.credits)}" data-course="credits" data-index="${index}" ${selectedSubject?"readonly":""} aria-label="Credits for course ${index+1}"><small>credits</small></span><button type="button" class="remove-course" data-remove-course="${index}" aria-label="Remove course ${index+1}" ${gpa.courses.length===1?"disabled":""}>×</button></div>`;
  }
  function renderGpa() {
    $("#gpa-workspace").innerHTML=`
      <section class="gpa-card point-card">
        <div class="feature-card-heading"><div><span class="section-kicker">REC GRADE SCALE</span><h3>Grade-point mapping</h3></div><label class="scale-maximum">Maximum point value<input type="number" min="0.01" step="0.01" inputmode="decimal" placeholder="10" value="${esc(gpa.scaleMax)}" data-scale-max></label></div>
        <p class="gpa-helper">REC points are prefilled: S 10, A+ 9, A 8, B+ 7, B 6.5, C+ 6, C 5, U 0. Edit these values only if your institution uses a different scale.</p>
        <div class="point-grid">${GRADES.map(grade=>`<label class="point-field"><span>${grade}</span><input type="number" min="0" step="0.01" inputmode="decimal" placeholder="—" value="${esc(gpa.points[grade])}" data-point="${grade}" aria-label="${grade} grade-point value"></label>`).join("")}</div>
      </section>
      <div class="gpa-grid">
        <section class="gpa-card semester-card">
          <div class="feature-card-heading"><div><span class="section-kicker">THIS SEMESTER</span><h3>Course grades &amp; credits</h3></div><span class="credit-cap">Curriculum credits auto-fill</span></div>
          <p class="gpa-helper">Choose a subject from Semesters I–VIII. Credits fill from the curriculum; choose Other for a custom course. Non-credit courses and U-grade courses are excluded from GPA and CGPA.</p>
          <div class="course-headings"><span>SUBJECT</span><span>GRADE</span><span>CREDITS</span><span></span></div>
          <div id="course-rows">${gpa.courses.map(gpaRow).join("")}</div>
          <button type="button" class="add-course" id="add-course">＋ Add another course</button>
          <div class="previous-study"><div><span class="section-kicker">OPTIONAL</span><h3>Previous semesters</h3><p>Enter your cumulative GPA and completed credits to estimate your updated CGPA.</p></div><div class="previous-inputs"><label>Previous CGPA<input type="number" min="0" step="0.01" inputmode="decimal" placeholder="Previous CGPA" value="${esc(gpa.previousGpa)}" data-previous="gpa"></label><label>Completed credits<input type="number" min="0" step="0.5" inputmode="decimal" placeholder="Completed credits" value="${esc(gpa.previousCredits)}" data-previous="credits"></label></div></div>
        </section>
        <aside class="gpa-results" aria-live="polite">
          <section class="gpa-score-card"><span class="section-kicker">SEMESTER RESULT</span><div class="gpa-score"><strong id="semester-gpa">—</strong><span>/ <span id="semester-scale">—</span></span></div><p>Weighted grade-point average</p><div class="gpa-divider"></div><span class="section-kicker">CUMULATIVE RESULT</span><div class="gpa-score"><strong id="cumulative-gpa">—</strong><span>/ <span id="cumulative-scale">—</span></span></div><p>Weighted across completed credits</p><div class="gpa-stat-row"><span>Credits this semester</span><strong id="calculated-credits">—</strong></div><div class="gpa-stat-row"><span>Total CGPA credits</span><strong id="total-credits">—</strong></div></section>
          <p id="gpa-status" class="gpa-status">Choose course subjects and grades to calculate GPA and CGPA with the REC grade-point mapping.</p>
        </aside>
      </div>
      <div class="gpa-footer"><span>GPA = Σ (course credits × course grade points) ÷ Σ course credits.</span><button type="button" class="button button-quiet" id="clear-gpa">Clear GPA entries</button></div>`;
    updateGpaResults();
  }
  function updateGpaResults() {
    const semesterNode=$("#semester-gpa"),cgpaNode=$("#cumulative-gpa"),creditsNode=$("#calculated-credits"),totalCreditsNode=$("#total-credits"),status=$("#gpa-status");
    if(!semesterNode)return;
    const maximum=gpa.scaleMax===""?NaN:Number(gpa.scaleMax);
    $("#semester-scale").textContent=Number.isFinite(maximum)&&maximum>0?Number(maximum.toFixed(2)).toString():"—";
    $("#cumulative-scale").textContent=Number.isFinite(maximum)&&maximum>0?Number(maximum.toFixed(2)).toString():"—";
    const selected=gpa.courses.map((course,index)=>({course,index})).filter(({course})=>(course.subjectId&&course.subjectId!=="__custom__")||course.grade||course.credits!==""||course.name.trim());
    const hasFailedCourses=selected.some(({course})=>course.grade==="U");
    const previousGpa=gpa.previousGpa===""?null:Number(gpa.previousGpa);
    const previousCredits=gpa.previousCredits===""?null:Number(gpa.previousCredits);
    if(!selected.length&&previousGpa===null&&previousCredits===null) {
      semesterNode.textContent="—";cgpaNode.textContent="—";creditsNode.textContent="—";totalCreditsNode.textContent="—";
      status.textContent="Choose course subjects and grades to calculate GPA and CGPA with the REC grade-point mapping.";status.className="gpa-status";return;
    }
    let invalid="";
    if((previousGpa===null)!==(previousCredits===null))invalid="Enter both previous CGPA and completed credits, or leave both blank.";
    if(selected.some(({course})=>course.grade&&course.grade!=="U"&&Number(course.credits)!==0)&&(!Number.isFinite(maximum)||maximum<=0))invalid="Enter your institution’s maximum grade-point value before calculating.";
    if(previousGpa!==null&&(!Number.isFinite(previousGpa)||previousGpa<0||(Number.isFinite(maximum)&&maximum>0&&previousGpa>maximum)))invalid=`Previous CGPA must be between 0 and ${Number.isFinite(maximum)&&maximum>0?maximum:"your scale maximum"}.`;
    if(previousCredits!==null&&(!Number.isFinite(previousCredits)||previousCredits<=0))invalid="Completed credits must be greater than zero.";
    let qualityPoints=0,credits=0,missingScale=[];
    for(const {course,index} of selected) {
      if(course.grade==="U")continue;
      const courseCredits=course.credits===""?NaN:Number(course.credits);
      if(courseCredits===0)continue;
      if(!Number.isFinite(courseCredits)||courseCredits<=0||courseCredits>10){invalid=invalid||`Enter credits greater than 0 and no more than 10 for course ${index+1}.`;continue;}
      if(!course.grade){invalid=invalid||`Choose a grade for course ${index+1}.`;continue;}
      const pointText=gpa.points[course.grade],point=pointText===""?NaN:Number(pointText);
      if(!Number.isFinite(point)||point<0||!Number.isFinite(maximum)||maximum<=0||point>maximum){missingScale.push(course.grade);continue;}
      qualityPoints+=courseCredits*point;credits+=courseCredits;
    }
    creditsNode.textContent=credits?Number(credits.toFixed(2)).toString():hasFailedCourses?"0":"—";
    if(invalid){semesterNode.textContent="—";cgpaNode.textContent="—";totalCreditsNode.textContent="—";status.textContent=invalid;status.className="gpa-status gpa-error";return;}
    if(missingScale.length){semesterNode.textContent="—";cgpaNode.textContent="—";totalCreditsNode.textContent="—";status.textContent=`Enter valid grade points from 0 to ${Number.isFinite(maximum)&&maximum>0?maximum:"your scale maximum"} for ${[...new Set(missingScale)].join(", ")} in the mapping above.`;status.className="gpa-status gpa-error";return;}
    if(!credits) {
      semesterNode.textContent="—";
      if(previousGpa!==null) {
        cgpaNode.textContent=previousGpa.toFixed(2);
        totalCreditsNode.textContent=Number(previousCredits.toFixed(2)).toString();
        status.textContent=selected.some(({course})=>Number(course.credits)===0)
          ?"Non-credit subjects are excluded. Showing your previous CGPA only; add credit-bearing courses to update it."
          :"Showing your previous CGPA only. Add this semester’s course grades and credits to update it.";
        if(hasFailedCourses)status.textContent=`U-grade courses are excluded. ${status.textContent}`;
      } else {
        cgpaNode.textContent="—";totalCreditsNode.textContent="—";
        status.textContent=hasFailedCourses
          ?"U-grade courses are excluded from GPA and CGPA. Add a passed course with credits to calculate."
          :selected.some(({course})=>Number(course.credits)===0)
          ?"Non-credit subjects are excluded. Add at least one credit-bearing course to calculate GPA."
          :"Add at least one graded course with credits to calculate GPA.";
      }
      status.className="gpa-status";return;
    }
    const semester=qualityPoints/credits;
    const cumulative=previousGpa===null?semester:(previousGpa*previousCredits+qualityPoints)/(previousCredits+credits);
    semesterNode.textContent=semester.toFixed(2);cgpaNode.textContent=cumulative.toFixed(2);
    totalCreditsNode.textContent=Number((credits+(previousCredits||0)).toFixed(2)).toString();
    status.textContent=previousGpa===null?"CGPA matches this semester GPA until previous-semester details are added.":"CGPA combines the previous CGPA with this semester’s course credits.";
    if(hasFailedCourses)status.textContent=`U-grade courses are excluded. ${status.textContent}`;
    status.className="gpa-status";
  }
  function setActiveTab(tab) {
    if(!["calculator","target","gpa"].includes(tab))return;
    activeTab=tab;document.body.dataset.tab=tab;
    document.querySelectorAll(".tool-tab[data-tab]").forEach(button=>button.classList.toggle("active",button.dataset.tab===tab));
    document.querySelectorAll(".tool-panel").forEach(panel=>{const active=panel.id===`${tab}-panel`;panel.hidden=!active;panel.classList.toggle("active",active);});
    if(tab==="target")renderTargetPlan();
    if(tab==="gpa")updateGpaResults();
  }
  function clearCalculator() {
    state.marks={};state.absent=false;state.invalid.clear();
    $("#student-name").value="";$("#subject-name").value="";
    $("#subject-picker").value="";$("#subject-name").hidden=true;$("#absent").checked=false;
    renderFields();renderResult();
  }

  $("#semester-filter").addEventListener("change",event=>{
    const selected=$("#subject-picker").value;
    const subject=SUBJECTS.find(item=>item.code===selected);
    const preserve=selected==="__manual__"||!subject||event.target.value==="all"||subject.semester===event.target.value;
    renderSubjectOptions(event.target.value,preserve?selected:"");
    if(!preserve){$("#subject-name").value="";$("#subject-name").hidden=true;renderResult();}
  });
  $("#subject-picker").addEventListener("change",updateSelectedSubject);
  $("#subject-type").addEventListener("change",event=>{
    state.subjectType=event.target.value;
    state.profileId="";
    $("#ltpc-profile").hidden=event.target.value!=="lot";
    $("#ltpc-profile").value="";
    if(event.target.value==="lot")$("#ltpc-profile").hidden=false;
    state.invalid.clear();
    renderFields();renderResult();
  });
  $("#ltpc-profile").addEventListener("change",event=>{
    state.profileId=event.target.value;
    state.invalid.clear();
    renderFields();renderResult();
  });
  $("#custom-profile-fields").addEventListener("input",event=>{
    const weightInput=event.target.closest("[data-custom-weight]");
    if(weightInput) {
      state.customWeights[weightInput.dataset.customWeight]=weightInput.value===""?"":Number(weightInput.value);
      const base=customBaseProfile();
      if(base) {
        const keys=componentKeysForProfile(base),internalKeys=internalComponentKeys(base);
        const weightNames={cat1:"CAT 1",cat2:"CAT 2",quizzes:"Quiz",labInternal:"Lab Internal",model:"Model",eseTheory:"Theory ESE",eseLab:"Lab ESE"};
        const internalWeight=internalKeys.reduce((sum,key)=>sum+(Number(state.customWeights[key])||0),0);
        const eseWeight=(Number(state.customWeights.eseTheory)||0)+(Number(state.customWeights.eseLab)||0);
        $("#custom-weight-total").textContent=weightTotalText(state.customWeights,keys);
        const hintFor=componentKeys=>componentKeys.map(key=>`${weightNames[key]} ${state.customWeights[key]}%`).join(" + ");
        const internalHint=document.querySelector('[data-weight-group="internal"]');
        const eseHint=document.querySelector('[data-weight-group="ese"]');
        if(internalHint)internalHint.textContent=hintFor(internalKeys);
        if(eseHint)eseHint.textContent=`Theory ${state.customWeights.eseTheory||0}% + Lab ${state.customWeights.eseLab||0}%`;
        $("#internal-label").textContent=`Internal contribution /${internalWeight}`;
        $("#external-label").textContent=`End-semester contribution /${eseWeight}`;
        $("#type-description").textContent=`${profileLabel(base)} · active component weights must total 100%.`;
        $("#scale-description").textContent=base.zeroCredit||eseWeight===0
          ?"Your grade is based on the final mark; no ESE minimum applies."
          :"Your final mark is out of 100; ESE marks below 45 / 100 result in U.";
        $("#u-grade-note").textContent=base.zeroCredit||eseWeight===0?"Below 50":"Below 50 or ESE below 45";
      }
      renderResult();
      return;
    }
    state.invalid.clear();
    renderFields();renderResult();
  });
  document.querySelectorAll("[data-tab]").forEach(button=>button.addEventListener("click",()=>setActiveTab(button.dataset.tab)));
  $("#assessment-fields").addEventListener("input",event=>{
    const input=event.target.closest("[data-mark]");
    if(input)updateMark(input);
  });
  $("#absent").addEventListener("change",event=>{
    state.absent=event.target.checked;
    if(isAbsent()){state.marks={};state.invalid.clear();}
    renderFields();renderResult();
  });
  $("#student-name").addEventListener("input",renderResult);
  $("#subject-name").addEventListener("input",renderResult);
  $("#reset-button").addEventListener("click",clearCalculator);
  $("#sample-button").addEventListener("click",()=>{
    const profile=selectedProfile();
    if(!profile)return;
    if(profile.subjectType==="lab")state.marks={labInternal:82,model:21,eseLab:90};
    else if(profile.subjectType==="lablot")state.marks={cat1:72,cat2:68,quizzes:45,labInternal:82,model:21,eseLab:90};
    else state.marks=profile.C===1?{cat1:72,quizzes:45,eseLab:90}:{cat1:72,cat2:68,quizzes:45};
    if(profile.theoryWeight)state.marks.eseTheory=90;
    if(profile.labWeight)state.marks.eseLab=93;
    state.absent=false;state.invalid.clear();
    $("#absent").checked=false;
    renderFields();renderResult();
  });
  $("#target-grade").addEventListener("change",renderTargetPlan);
  $("#gpa-workspace").addEventListener("input",event=>{
    if(event.target.matches("[data-scale-max]")){gpa.scaleMax=event.target.value;updateGpaResults();return;}
    const point=event.target.dataset.point;
    if(point!==undefined){gpa.points[point]=event.target.value;updateGpaResults();return;}
    const courseField=event.target.dataset.course;
    if(courseField==="subject")return;
    if(courseField){gpa.courses[Number(event.target.dataset.index)][courseField]=event.target.value;updateGpaResults();return;}
    const previous=event.target.dataset.previous;
    if(previous){if(previous==="gpa")gpa.previousGpa=event.target.value;else gpa.previousCredits=event.target.value;updateGpaResults();}
  });
  $("#gpa-workspace").addEventListener("change",event=>{
    const courseField=event.target.dataset.course;
    if(courseField==="subject") {
      const index=Number(event.target.dataset.index),subjectId=event.target.value;
      if(subjectId==="__custom__")gpa.courses[index]={subjectId,name:"",grade:"",credits:""};
      else if(subjectId) {
        const subject=GPA_SUBJECTS.find(item=>item.id===subjectId);
        if(!subject)return;
        gpa.courses[index]={subjectId:subject.id,name:subject.name,grade:"",credits:String(subject.credits)};
      } else gpa.courses[index]={subjectId:"",name:"",grade:"",credits:""};
      renderGpa();
      const nextInput=subjectId==="__custom__"?`#course-name-${index}`:`#course-grade-${index}`;
      $(nextInput).focus();
      return;
    }
    if(courseField){gpa.courses[Number(event.target.dataset.index)][courseField]=event.target.value;updateGpaResults();}
  });
  $("#gpa-workspace").addEventListener("click",event=>{
    if(event.target.id==="add-course"){gpa.courses.push({subjectId:"",name:"",grade:"",credits:""});renderGpa();$("#course-subject-"+(gpa.courses.length-1)).focus();}
    const remove=event.target.closest("[data-remove-course]");
    if(remove){gpa.courses.splice(Number(remove.dataset.removeCourse),1);if(!gpa.courses.length)gpa.courses.push({subjectId:"",name:"",grade:"",credits:""});renderGpa();}
    if(event.target.id==="clear-gpa"){
      gpa.points={...REC_GRADE_POINTS};
      gpa.scaleMax="10";
      gpa.courses=[{subjectId:"",name:"",grade:"",credits:""}];gpa.previousGpa="";gpa.previousCredits="";renderGpa();
    }
  });
  $("#copy-result").addEventListener("click",async event=>{
    const button=event.currentTarget;
    if($("#grade-value").textContent==="—"){button.textContent="Enter marks first";setTimeout(()=>{button.textContent="Copy result";},1700);return;}
    const profile=selectedProfile();
    const breakdown=profile.zeroCredit&&!profile.custom
      ?`CAT 1 + CAT 2 + quiz: ${$("#internal-value").textContent}/200\nConverted marks: ${$("#external-value").textContent}/100`
      :profile.zeroCredit
        ?`Weighted assessment contribution: ${$("#internal-value").textContent}/${numberFormat(profile.internalWeight)}\nEnd-semester examination: not applicable`
        :`Internal contribution: ${$("#internal-value").textContent}/${numberFormat(profile.internalWeight??50)}\nEnd-semester contribution: ${$("#external-value").textContent}/${numberFormat(profile.eseWeight??50)}`;
    const summary=`${$("#result-context").textContent}\n${profileLabel(profile)}\n${breakdown}\nFinal mark: ${$("#total-value").textContent}/100\nGrade: ${$("#grade-value").textContent}`;
    try {
      if(navigator.clipboard&&navigator.clipboard.writeText)await navigator.clipboard.writeText(summary);
      else {
        const temporary=document.createElement("textarea");temporary.value=summary;temporary.style.position="fixed";temporary.style.opacity="0";document.body.append(temporary);temporary.select();
        if(!document.execCommand("copy"))throw new Error("Clipboard access is unavailable.");
        temporary.remove();
      }
      button.textContent="Copied!";
    } catch(error) {
      console.error("Could not copy the result.",error);
      button.textContent="Copy unavailable";
    }
    setTimeout(()=>{button.textContent="Copy result";},1700);
  });
  $("#print-result").addEventListener("click",()=>window.print());

  renderSubjectOptions();
  renderFields();
  renderGpa();
  renderResult();
  setActiveTab("calculator");
})();
