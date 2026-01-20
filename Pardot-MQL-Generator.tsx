<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">
<html>
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
  <meta http-equiv="Content-Style-Type" content="text/css">
  <title></title>
  <meta name="Generator" content="Cocoa HTML Writer">
  <meta name="CocoaVersion" content="2575.7">
  <style type="text/css">
    p.p1 {margin: 0.0px 0.0px 0.0px 0.0px; font: 12.0px Helvetica}
    p.p2 {margin: 0.0px 0.0px 0.0px 0.0px; font: 12.0px Helvetica; min-height: 14.0px}
  </style>
</head>
<body>
<p class="p1">import React, { useState, useEffect } from 'react';</p>
<p class="p1">import {<span class="Apple-converted-space"> </span></p>
<p class="p1"><span class="Apple-converted-space">  </span>BarChart,<span class="Apple-converted-space"> </span></p>
<p class="p1"><span class="Apple-converted-space">  </span>Target,<span class="Apple-converted-space"> </span></p>
<p class="p1"><span class="Apple-converted-space">  </span>Sliders,<span class="Apple-converted-space"> </span></p>
<p class="p1"><span class="Apple-converted-space">  </span>CheckCircle,<span class="Apple-converted-space"> </span></p>
<p class="p1"><span class="Apple-converted-space">  </span>AlertCircle,<span class="Apple-converted-space"> </span></p>
<p class="p1"><span class="Apple-converted-space">  </span>Copy,<span class="Apple-converted-space"> </span></p>
<p class="p1"><span class="Apple-converted-space">  </span>ArrowRight,</p>
<p class="p1"><span class="Apple-converted-space">  </span>Settings,</p>
<p class="p1"><span class="Apple-converted-space">  </span>Shield,</p>
<p class="p1"><span class="Apple-converted-space">  </span>Zap</p>
<p class="p1">} from 'lucide-react';</p>
<p class="p2"><br></p>
<p class="p1">const Card = ({ children, className = "" }) =&gt; (</p>
<p class="p1"><span class="Apple-converted-space">  </span>&lt;div className={`bg-white rounded-lg shadow-md p-6 ${className}`}&gt;</p>
<p class="p1"><span class="Apple-converted-space">    </span>{children}</p>
<p class="p1"><span class="Apple-converted-space">  </span>&lt;/div&gt;</p>
<p class="p1">);</p>
<p class="p2"><br></p>
<p class="p1">const Button = ({ onClick, children, variant = "primary", className = "", disabled = false }) =&gt; {</p>
<p class="p1"><span class="Apple-converted-space">  </span>const baseStyle = "px-4 py-2 rounded-md font-medium transition-colors flex items-center justify-center gap-2";</p>
<p class="p1"><span class="Apple-converted-space">  </span>const variants = {</p>
<p class="p1"><span class="Apple-converted-space">    </span>primary: "bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-300",</p>
<p class="p1"><span class="Apple-converted-space">    </span>secondary: "bg-gray-100 text-gray-700 hover:bg-gray-200",</p>
<p class="p1"><span class="Apple-converted-space">    </span>outline: "border border-gray-300 text-gray-600 hover:bg-gray-50"</p>
<p class="p1"><span class="Apple-converted-space">  </span>};</p>
<p class="p1"><span class="Apple-converted-space">  </span>return (</p>
<p class="p1"><span class="Apple-converted-space">    </span>&lt;button<span class="Apple-converted-space"> </span></p>
<p class="p1"><span class="Apple-converted-space">      </span>onClick={onClick}<span class="Apple-converted-space"> </span></p>
<p class="p1"><span class="Apple-converted-space">      </span>className={`${baseStyle} ${variants[variant]} ${className}`}</p>
<p class="p1"><span class="Apple-converted-space">      </span>disabled={disabled}</p>
<p class="p1"><span class="Apple-converted-space">    </span>&gt;</p>
<p class="p1"><span class="Apple-converted-space">      </span>{children}</p>
<p class="p1"><span class="Apple-converted-space">    </span>&lt;/button&gt;</p>
<p class="p1"><span class="Apple-converted-space">  </span>);</p>
<p class="p1">};</p>
<p class="p2"><br></p>
<p class="p1">export default function PardotMQLArchitect() {</p>
<p class="p1"><span class="Apple-converted-space">  </span>const [step, setStep] = useState(1);</p>
<p class="p1"><span class="Apple-converted-space">  </span>const [strategy, setStrategy] = useState('balanced'); // balanced, fit, interest</p>
<p class="p1"><span class="Apple-converted-space">  </span>const [strictness, setStrictness] = useState('moderate'); // loose, moderate, strict</p>
<p class="p2"><span class="Apple-converted-space">  </span></p>
<p class="p1"><span class="Apple-converted-space">  </span>// Configuration</p>
<p class="p1"><span class="Apple-converted-space">  </span>const [grades, setGrades] = useState(['A', 'B', 'C', 'D']);</p>
<p class="p1"><span class="Apple-converted-space">  </span>const [scoreIntervals, setScoreIntervals] = useState([50, 100, 150]);</p>
<p class="p2"><span class="Apple-converted-space">  </span></p>
<p class="p1"><span class="Apple-converted-space">  </span>// The MQL Matrix State (Grade + ScoreTier -&gt; Boolean)</p>
<p class="p1"><span class="Apple-converted-space">  </span>const [matrix, setMatrix] = useState({});</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">  </span>// Initialize Matrix based on strategy when configuration changes or step 3 is reached</p>
<p class="p1"><span class="Apple-converted-space">  </span>useEffect(() =&gt; {</p>
<p class="p1"><span class="Apple-converted-space">    </span>if (step === 3) {</p>
<p class="p1"><span class="Apple-converted-space">      </span>generateSuggestion();</p>
<p class="p1"><span class="Apple-converted-space">    </span>}</p>
<p class="p1"><span class="Apple-converted-space">  </span>}, [step, strategy, strictness]);</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">  </span>const generateSuggestion = () =&gt; {</p>
<p class="p1"><span class="Apple-converted-space">    </span>const newMatrix = {};</p>
<p class="p1"><span class="Apple-converted-space">    </span>const sortedScores = [...scoreIntervals].sort((a, b) =&gt; a - b);</p>
<p class="p2"><span class="Apple-converted-space">    </span></p>
<p class="p1"><span class="Apple-converted-space">    </span>grades.forEach(grade =&gt; {</p>
<p class="p1"><span class="Apple-converted-space">      </span>sortedScores.forEach((score, index) =&gt; {</p>
<p class="p1"><span class="Apple-converted-space">        </span>const key = `${grade}-${score}`;</p>
<p class="p1"><span class="Apple-converted-space">        </span>let isMQL = false;</p>
<p class="p2"><span class="Apple-converted-space">        </span></p>
<p class="p1"><span class="Apple-converted-space">        </span>// Logic Engine for Best Practices</p>
<p class="p1"><span class="Apple-converted-space">        </span>// Higher grades (A) need lower scores. Lower grades (D) need higher scores.</p>
<p class="p2"><span class="Apple-converted-space">        </span></p>
<p class="p1"><span class="Apple-converted-space">        </span>const gradeWeight = { 'A': 4, 'B': 3, 'C': 2, 'D': 1, 'F': 0 }[grade] || 1;</p>
<p class="p1"><span class="Apple-converted-space">        </span>const scoreWeight = index + 1; // 1 (lowest tier) to N (highest tier)</p>
<p class="p2"><span class="Apple-converted-space">        </span></p>
<p class="p1"><span class="Apple-converted-space">        </span>let threshold = 4; // Default Moderate/Balanced</p>
<p class="p2"><span class="Apple-converted-space">        </span></p>
<p class="p1"><span class="Apple-converted-space">        </span>if (strictness === 'loose') threshold = 3;</p>
<p class="p1"><span class="Apple-converted-space">        </span>if (strictness === 'strict') threshold = 5;</p>
<p class="p2"><span class="Apple-converted-space">        </span></p>
<p class="p1"><span class="Apple-converted-space">        </span>if (strategy === 'fit') {</p>
<p class="p1"><span class="Apple-converted-space">          </span>// If emphasizing fit, low grades get penalized heavily</p>
<p class="p1"><span class="Apple-converted-space">          </span>if (gradeWeight &lt; 3) threshold += 1;</p>
<p class="p1"><span class="Apple-converted-space">        </span>} else if (strategy === 'interest') {</p>
<p class="p1"><span class="Apple-converted-space">          </span>// If emphasizing interest, require higher score weights generally</p>
<p class="p1"><span class="Apple-converted-space">          </span>threshold += 0.5;</p>
<p class="p1"><span class="Apple-converted-space">        </span>}</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">        </span>if (gradeWeight + scoreWeight &gt;= threshold) {</p>
<p class="p1"><span class="Apple-converted-space">           </span>isMQL = true;</p>
<p class="p1"><span class="Apple-converted-space">        </span>}</p>
<p class="p2"><span class="Apple-converted-space">        </span></p>
<p class="p1"><span class="Apple-converted-space">        </span>// Hard rule: D grades usually strictly require max score or manual review</p>
<p class="p1"><span class="Apple-converted-space">        </span>if (grade === 'D' &amp;&amp; strictness !== 'loose' &amp;&amp; index &lt; sortedScores.length - 1) {</p>
<p class="p1"><span class="Apple-converted-space">          </span>isMQL = false;</p>
<p class="p1"><span class="Apple-converted-space">        </span>}</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">        </span>newMatrix[key] = isMQL;</p>
<p class="p1"><span class="Apple-converted-space">      </span>});</p>
<p class="p1"><span class="Apple-converted-space">    </span>});</p>
<p class="p1"><span class="Apple-converted-space">    </span>setMatrix(newMatrix);</p>
<p class="p1"><span class="Apple-converted-space">  </span>};</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">  </span>const toggleCell = (grade, score) =&gt; {</p>
<p class="p1"><span class="Apple-converted-space">    </span>const key = `${grade}-${score}`;</p>
<p class="p1"><span class="Apple-converted-space">    </span>setMatrix(prev =&gt; ({</p>
<p class="p1"><span class="Apple-converted-space">      </span>...prev,</p>
<p class="p1"><span class="Apple-converted-space">      </span>[key]: !prev[key]</p>
<p class="p1"><span class="Apple-converted-space">    </span>}));</p>
<p class="p1"><span class="Apple-converted-space">  </span>};</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">  </span>const renderStep1 = () =&gt; (</p>
<p class="p1"><span class="Apple-converted-space">    </span>&lt;div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500"&gt;</p>
<p class="p1"><span class="Apple-converted-space">      </span>&lt;div className="text-center mb-8"&gt;</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;h2 className="text-2xl font-bold text-gray-800"&gt;Review Scoring &amp; Grading Models&lt;/h2&gt;</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;p className="text-gray-600 mt-2"&gt;First, let's establish the baselines from your existing Pardot setup.&lt;/p&gt;</p>
<p class="p1"><span class="Apple-converted-space">      </span>&lt;/div&gt;</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">      </span>&lt;div className="grid md:grid-cols-2 gap-6"&gt;</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;Card&gt;</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;div className="flex items-center gap-2 mb-4"&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;Shield className="w-5 h-5 text-blue-600" /&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;h3 className="font-semibold text-lg"&gt;Grading (Fit)&lt;/h3&gt;</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;p className="text-sm text-gray-500 mb-4"&gt;Which letter grades are active in your profiles?&lt;/p&gt;</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;div className="flex flex-wrap gap-2"&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>{['A', 'B', 'C', 'D', 'F'].map(g =&gt; (</p>
<p class="p1"><span class="Apple-converted-space">              </span>&lt;button</p>
<p class="p1"><span class="Apple-converted-space">                </span>key={g}</p>
<p class="p1"><span class="Apple-converted-space">                </span>onClick={() =&gt; {</p>
<p class="p1"><span class="Apple-converted-space">                  </span>if (grades.includes(g)) setGrades(grades.filter(x =&gt; x !== g));</p>
<p class="p1"><span class="Apple-converted-space">                  </span>else setGrades([...grades, g].sort());</p>
<p class="p1"><span class="Apple-converted-space">                </span>}}</p>
<p class="p1"><span class="Apple-converted-space">                </span>className={`w-10 h-10 rounded-full font-bold transition-all ${</p>
<p class="p1"><span class="Apple-converted-space">                  </span>grades.includes(g)<span class="Apple-converted-space"> </span></p>
<p class="p1"><span class="Apple-converted-space">                    </span>? 'bg-blue-100 text-blue-700 border-2 border-blue-500'<span class="Apple-converted-space"> </span></p>
<p class="p1"><span class="Apple-converted-space">                    </span>: 'bg-gray-100 text-gray-400'</p>
<p class="p1"><span class="Apple-converted-space">                </span>}`}</p>
<p class="p1"><span class="Apple-converted-space">              </span>&gt;</p>
<p class="p1"><span class="Apple-converted-space">                </span>{g}</p>
<p class="p1"><span class="Apple-converted-space">              </span>&lt;/button&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>))}</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;div className="mt-4 text-xs text-gray-500 bg-gray-50 p-3 rounded"&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;strong&gt;Tip:&lt;/strong&gt; Grading measures how much the prospect matches your Ideal Customer Profile (Location, Industry, Job Title).</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;/Card&gt;</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;Card&gt;</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;div className="flex items-center gap-2 mb-4"&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;Zap className="w-5 h-5 text-orange-500" /&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;h3 className="font-semibold text-lg"&gt;Scoring (Interest)&lt;/h3&gt;</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;p className="text-sm text-gray-500 mb-4"&gt;Define your score thresholds. (e.g., 50, 100, 150)&lt;/p&gt;</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;div className="space-y-3"&gt;</p>
<p class="p1"><span class="Apple-converted-space">             </span>{scoreIntervals.map((score, idx) =&gt; (</p>
<p class="p1"><span class="Apple-converted-space">               </span>&lt;div key={idx} className="flex gap-2 items-center"&gt;</p>
<p class="p1"><span class="Apple-converted-space">                 </span>&lt;span className="text-sm font-medium w-16"&gt;Tier {idx + 1}:&lt;/span&gt;</p>
<p class="p1"><span class="Apple-converted-space">                 </span>&lt;input<span class="Apple-converted-space"> </span></p>
<p class="p1"><span class="Apple-converted-space">                    </span>type="number"<span class="Apple-converted-space"> </span></p>
<p class="p1"><span class="Apple-converted-space">                    </span>value={score}<span class="Apple-converted-space"> </span></p>
<p class="p1"><span class="Apple-converted-space">                    </span>onChange={(e) =&gt; {</p>
<p class="p1"><span class="Apple-converted-space">                      </span>const newScores = [...scoreIntervals];</p>
<p class="p1"><span class="Apple-converted-space">                      </span>newScores[idx] = parseInt(e.target.value) || 0;</p>
<p class="p1"><span class="Apple-converted-space">                      </span>setScoreIntervals(newScores.sort((a,b) =&gt; a-b));</p>
<p class="p1"><span class="Apple-converted-space">                    </span>}}</p>
<p class="p1"><span class="Apple-converted-space">                    </span>className="border rounded px-3 py-1 w-full"</p>
<p class="p1"><span class="Apple-converted-space">                 </span>/&gt;</p>
<p class="p1"><span class="Apple-converted-space">                 </span>&lt;span className="text-xs text-gray-400"&gt;+ points&lt;/span&gt;</p>
<p class="p1"><span class="Apple-converted-space">               </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">             </span>))}</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">           </span>&lt;div className="mt-4 text-xs text-gray-500 bg-gray-50 p-3 rounded"&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;strong&gt;Tip:&lt;/strong&gt; Scoring measures implicit engagement (Link clicks, Page views, Form fills).</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;/Card&gt;</p>
<p class="p1"><span class="Apple-converted-space">      </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">    </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">  </span>);</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">  </span>const renderStep2 = () =&gt; (</p>
<p class="p1"><span class="Apple-converted-space">    </span>&lt;div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500"&gt;</p>
<p class="p1"><span class="Apple-converted-space">      </span>&lt;div className="text-center mb-8"&gt;</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;h2 className="text-2xl font-bold text-gray-800"&gt;Define MQL Strategy&lt;/h2&gt;</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;p className="text-gray-600 mt-2"&gt;How aggressive should your MQL criteria be?&lt;/p&gt;</p>
<p class="p1"><span class="Apple-converted-space">      </span>&lt;/div&gt;</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">      </span>&lt;div className="grid md:grid-cols-2 gap-8"&gt;</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;Card className="hover:border-blue-300 border border-transparent transition-all cursor-pointer" onClick={() =&gt; setStrategy('fit')}&gt;</p>
<p class="p1"><span class="Apple-converted-space">           </span>&lt;h3 className="font-semibold text-lg mb-2"&gt;Priority&lt;/h3&gt;</p>
<p class="p1"><span class="Apple-converted-space">           </span>&lt;div className="flex gap-2 mb-6"&gt;</p>
<p class="p1"><span class="Apple-converted-space">             </span>&lt;button onClick={(e) =&gt; { e.stopPropagation(); setStrategy('fit'); }} className={`flex-1 py-2 rounded text-sm ${strategy === 'fit' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}&gt;Fit Focused&lt;/button&gt;</p>
<p class="p1"><span class="Apple-converted-space">             </span>&lt;button onClick={(e) =&gt; { e.stopPropagation(); setStrategy('balanced'); }} className={`flex-1 py-2 rounded text-sm ${strategy === 'balanced' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}&gt;Balanced&lt;/button&gt;</p>
<p class="p1"><span class="Apple-converted-space">             </span>&lt;button onClick={(e) =&gt; { e.stopPropagation(); setStrategy('interest'); }} className={`flex-1 py-2 rounded text-sm ${strategy === 'interest' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}&gt;Activity Focused&lt;/button&gt;</p>
<p class="p1"><span class="Apple-converted-space">           </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">           </span>&lt;p className="text-sm text-gray-600"&gt;</p>
<p class="p1"><span class="Apple-converted-space">             </span>{strategy === 'fit' &amp;&amp; "We only want MQLs if they match our ICP perfectly. We will accept lower activity if the fit is right."}</p>
<p class="p1"><span class="Apple-converted-space">             </span>{strategy === 'balanced' &amp;&amp; "A mix of both. Great fit needs less activity. Lower fit needs high activity."}</p>
<p class="p1"><span class="Apple-converted-space">             </span>{strategy === 'interest' &amp;&amp; "We want anyone who is showing high buying signals, even if their job title or industry isn't perfect."}</p>
<p class="p1"><span class="Apple-converted-space">           </span>&lt;/p&gt;</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;/Card&gt;</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;Card className="hover:border-blue-300 border border-transparent transition-all cursor-pointer"&gt;</p>
<p class="p1"><span class="Apple-converted-space">           </span>&lt;h3 className="font-semibold text-lg mb-2"&gt;Strictness&lt;/h3&gt;</p>
<p class="p1"><span class="Apple-converted-space">           </span>&lt;div className="flex gap-2 mb-6"&gt;</p>
<p class="p1"><span class="Apple-converted-space">             </span>&lt;button onClick={() =&gt; setStrictness('loose')} className={`flex-1 py-2 rounded text-sm ${strictness === 'loose' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}&gt;Loose&lt;/button&gt;</p>
<p class="p1"><span class="Apple-converted-space">             </span>&lt;button onClick={() =&gt; setStrictness('moderate')} className={`flex-1 py-2 rounded text-sm ${strictness === 'moderate' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}&gt;Moderate&lt;/button&gt;</p>
<p class="p1"><span class="Apple-converted-space">             </span>&lt;button onClick={() =&gt; setStrictness('strict')} className={`flex-1 py-2 rounded text-sm ${strictness === 'strict' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}&gt;Strict&lt;/button&gt;</p>
<p class="p1"><span class="Apple-converted-space">           </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;p className="text-sm text-gray-600"&gt;</p>
<p class="p1"><span class="Apple-converted-space">             </span>{strictness === 'loose' &amp;&amp; "Pass more leads to sales. Good for teams with low lead volume."}</p>
<p class="p1"><span class="Apple-converted-space">             </span>{strictness === 'moderate' &amp;&amp; "Standard quality control. Filters out the noise."}</p>
<p class="p1"><span class="Apple-converted-space">             </span>{strictness === 'strict' &amp;&amp; "Only the absolute best leads. Use this if your Sales team is overwhelmed."}</p>
<p class="p1"><span class="Apple-converted-space">           </span>&lt;/p&gt;</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;/Card&gt;</p>
<p class="p1"><span class="Apple-converted-space">      </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">    </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">  </span>);</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">  </span>const renderStep3 = () =&gt; (</p>
<p class="p1"><span class="Apple-converted-space">    </span>&lt;div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500"&gt;</p>
<p class="p1"><span class="Apple-converted-space">      </span>&lt;div className="text-center mb-8"&gt;</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;h2 className="text-2xl font-bold text-gray-800"&gt;The MQL Matrix&lt;/h2&gt;</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;p className="text-gray-600 mt-2"&gt;</p>
<p class="p1"><span class="Apple-converted-space">          </span>Review the generated logic. &lt;span className="text-blue-600 font-bold"&gt;Click cells&lt;/span&gt; to manually override.</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;/p&gt;</p>
<p class="p1"><span class="Apple-converted-space">      </span>&lt;/div&gt;</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">      </span>&lt;div className="overflow-x-auto pb-4"&gt;</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;div className="min-w-[600px] flex flex-col items-center"&gt;</p>
<p class="p1"><span class="Apple-converted-space">          </span>{/* Header Row */}</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;div className="flex gap-4 mb-4"&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;div className="w-24 text-right font-bold text-gray-500 pt-8"&gt;Grading →&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>{scoreIntervals.map((score, i) =&gt; (</p>
<p class="p1"><span class="Apple-converted-space">              </span>&lt;div key={i} className="w-32 text-center"&gt;</p>
<p class="p1"><span class="Apple-converted-space">                </span>&lt;div className="text-xs text-gray-400 uppercase tracking-wider mb-1"&gt;Score Tier {i+1}&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">                </span>&lt;div className="font-bold text-lg text-gray-800"&gt;{score}+&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">              </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>))}</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;/div&gt;</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">          </span>{/* Matrix Body */}</p>
<p class="p1"><span class="Apple-converted-space">          </span>{grades.map(grade =&gt; (</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;div key={grade} className="flex gap-4 mb-3"&gt;</p>
<p class="p1"><span class="Apple-converted-space">              </span>&lt;div className="w-24 flex items-center justify-end"&gt;</p>
<p class="p1"><span class="Apple-converted-space">                </span>&lt;div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shadow-sm</p>
<p class="p1"><span class="Apple-converted-space">                  </span>${grade === 'A' ? 'bg-emerald-500' :<span class="Apple-converted-space"> </span></p>
<p class="p1"><span class="Apple-converted-space">                    </span>grade === 'B' ? 'bg-teal-500' :<span class="Apple-converted-space"> </span></p>
<p class="p1"><span class="Apple-converted-space">                    </span>grade === 'C' ? 'bg-blue-500' : 'bg-indigo-400'}`}&gt;</p>
<p class="p1"><span class="Apple-converted-space">                  </span>{grade}</p>
<p class="p1"><span class="Apple-converted-space">                </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">              </span>&lt;/div&gt;</p>
<p class="p2"><span class="Apple-converted-space">              </span></p>
<p class="p1"><span class="Apple-converted-space">              </span>{scoreIntervals.map(score =&gt; {</p>
<p class="p1"><span class="Apple-converted-space">                </span>const key = `${grade}-${score}`;</p>
<p class="p1"><span class="Apple-converted-space">                </span>const isActive = matrix[key];</p>
<p class="p1"><span class="Apple-converted-space">                </span>return (</p>
<p class="p1"><span class="Apple-converted-space">                  </span>&lt;button</p>
<p class="p1"><span class="Apple-converted-space">                    </span>key={key}</p>
<p class="p1"><span class="Apple-converted-space">                    </span>onClick={() =&gt; toggleCell(grade, score)}</p>
<p class="p1"><span class="Apple-converted-space">                    </span>className={`w-32 h-20 rounded-lg border-2 flex flex-col items-center justify-center transition-all duration-200</p>
<p class="p1"><span class="Apple-converted-space">                      </span>${isActive<span class="Apple-converted-space"> </span></p>
<p class="p1"><span class="Apple-converted-space">                        </span>? 'bg-green-50 border-green-500 shadow-md transform scale-105'<span class="Apple-converted-space"> </span></p>
<p class="p1"><span class="Apple-converted-space">                        </span>: 'bg-white border-gray-200 hover:border-gray-300 opacity-60 grayscale'</p>
<p class="p1"><span class="Apple-converted-space">                      </span>}`}</p>
<p class="p1"><span class="Apple-converted-space">                  </span>&gt;</p>
<p class="p1"><span class="Apple-converted-space">                    </span>{isActive ? (</p>
<p class="p1"><span class="Apple-converted-space">                      </span>&lt;&gt;</p>
<p class="p1"><span class="Apple-converted-space">                        </span>&lt;CheckCircle className="w-6 h-6 text-green-600 mb-1" /&gt;</p>
<p class="p1"><span class="Apple-converted-space">                        </span>&lt;span className="text-xs font-bold text-green-700"&gt;MQL&lt;/span&gt;</p>
<p class="p1"><span class="Apple-converted-space">                      </span>&lt;/&gt;</p>
<p class="p1"><span class="Apple-converted-space">                    </span>) : (</p>
<p class="p1"><span class="Apple-converted-space">                      </span>&lt;span className="text-xs text-gray-400"&gt;Nurture&lt;/span&gt;</p>
<p class="p1"><span class="Apple-converted-space">                    </span>)}</p>
<p class="p1"><span class="Apple-converted-space">                  </span>&lt;/button&gt;</p>
<p class="p1"><span class="Apple-converted-space">                </span>);</p>
<p class="p1"><span class="Apple-converted-space">              </span>})}</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">          </span>))}</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">      </span>&lt;/div&gt;</p>
<p class="p2"><span class="Apple-converted-space">      </span></p>
<p class="p1"><span class="Apple-converted-space">      </span>&lt;div className="bg-blue-50 p-4 rounded-md border border-blue-200 flex gap-3 items-start max-w-2xl mx-auto"&gt;</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;AlertCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" /&gt;</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;div className="text-sm text-blue-800"&gt;</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;strong&gt;Analysis:&lt;/strong&gt; Based on your &lt;em&gt;{strategy}&lt;/em&gt; strategy and &lt;em&gt;{strictness}&lt;/em&gt; strictness,<span class="Apple-converted-space"> </span></p>
<p class="p1"><span class="Apple-converted-space">          </span>we've highlighted the "Sweet Spot". {grades.includes('A') ? 'A-Grade leads need less activity to qualify.' : ''}<span class="Apple-converted-space"> </span></p>
<p class="p1"><span class="Apple-converted-space">          </span>{grades.includes('C') ? ' Lower grades (C/D) require significantly higher engagement scores.' : ''}</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">      </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">    </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">  </span>);</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">  </span>const renderStep4 = () =&gt; {</p>
<p class="p1"><span class="Apple-converted-space">    </span>// Generate Text Logic</p>
<p class="p1"><span class="Apple-converted-space">    </span>let ruleText = "=== PARDOT AUTOMATION RULE CRITERIA ===\n\n";</p>
<p class="p1"><span class="Apple-converted-space">    </span>ruleText += "Match Type: Match Any\n\n";</p>
<p class="p2"><span class="Apple-converted-space">    </span></p>
<p class="p1"><span class="Apple-converted-space">    </span>let rules = [];</p>
<p class="p2"><span class="Apple-converted-space">    </span></p>
<p class="p1"><span class="Apple-converted-space">    </span>grades.forEach(grade =&gt; {</p>
<p class="p1"><span class="Apple-converted-space">      </span>// Find the lowest score threshold that triggers MQL for this grade</p>
<p class="p1"><span class="Apple-converted-space">      </span>const triggeringScores = scoreIntervals.filter(score =&gt; matrix[`${grade}-${score}`]);</p>
<p class="p2"><span class="Apple-converted-space">      </span></p>
<p class="p1"><span class="Apple-converted-space">      </span>if (triggeringScores.length &gt; 0) {</p>
<p class="p1"><span class="Apple-converted-space">        </span>// We only need the minimum score because if they have 100, they also have 50.</p>
<p class="p1"><span class="Apple-converted-space">        </span>// However, if the user manually created a gap (e.g. 50 is yes, 100 is no, 150 is yes), we need to be careful.</p>
<p class="p1"><span class="Apple-converted-space">        </span>// For simplicity in Pardot logic, we usually say "Grade is X AND Score is greater than Y".</p>
<p class="p1"><span class="Apple-converted-space">        </span>// We will find the MINIMUM score required for this grade to be MQL.</p>
<p class="p1"><span class="Apple-converted-space">        </span>const minScore = Math.min(...triggeringScores);</p>
<p class="p2"><span class="Apple-converted-space">        </span></p>
<p class="p1"><span class="Apple-converted-space">        </span>rules.push({</p>
<p class="p1"><span class="Apple-converted-space">          </span>grade,</p>
<p class="p1"><span class="Apple-converted-space">          </span>minScore</p>
<p class="p1"><span class="Apple-converted-space">        </span>});</p>
<p class="p2"><span class="Apple-converted-space">        </span></p>
<p class="p1"><span class="Apple-converted-space">        </span>ruleText += `Rule Group for Grade ${grade}:\n`;</p>
<p class="p1"><span class="Apple-converted-space">        </span>ruleText += ` <span class="Apple-converted-space">  </span>• Profile Grade is greater than or equal to ${grade}\n`;</p>
<p class="p1"><span class="Apple-converted-space">        </span>ruleText += ` <span class="Apple-converted-space">  </span>• Score is greater than or equal to ${minScore}\n\n`;</p>
<p class="p1"><span class="Apple-converted-space">      </span>}</p>
<p class="p1"><span class="Apple-converted-space">    </span>});</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">    </span>if (rules.length === 0) ruleText += "No criteria selected.";</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">    </span>return (</p>
<p class="p1"><span class="Apple-converted-space">      </span>&lt;div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500"&gt;</p>
<p class="p1"><span class="Apple-converted-space">         </span>&lt;div className="text-center mb-8"&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;h2 className="text-2xl font-bold text-gray-800"&gt;Your MQL Blueprint&lt;/h2&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;p className="text-gray-600 mt-2"&gt;</p>
<p class="p1"><span class="Apple-converted-space">              </span>Copy this logic into a Pardot Automation Rule to route your leads.</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;/p&gt;</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;/div&gt;</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;div className="bg-slate-900 rounded-lg p-6 shadow-xl overflow-hidden relative group"&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;button<span class="Apple-converted-space"> </span></p>
<p class="p1"><span class="Apple-converted-space">              </span>onClick={() =&gt; {</p>
<p class="p1"><span class="Apple-converted-space">                </span>navigator.clipboard.writeText(ruleText);</p>
<p class="p1"><span class="Apple-converted-space">                </span>// In a real app we'd show a toast here</p>
<p class="p1"><span class="Apple-converted-space">              </span>}}</p>
<p class="p1"><span class="Apple-converted-space">              </span>className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded transition-colors"</p>
<p class="p1"><span class="Apple-converted-space">              </span>title="Copy to clipboard"</p>
<p class="p1"><span class="Apple-converted-space">            </span>&gt;</p>
<p class="p1"><span class="Apple-converted-space">              </span>&lt;Copy className="w-5 h-5" /&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;/button&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;pre className="text-green-400 font-mono text-sm whitespace-pre-wrap font-medium"&gt;</p>
<p class="p1"><span class="Apple-converted-space">              </span>{ruleText}</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;/pre&gt;</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;/div&gt;</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;div className="grid md:grid-cols-2 gap-6 mt-8"&gt;</p>
<p class="p1"><span class="Apple-converted-space">             </span>&lt;Card&gt;</p>
<p class="p1"><span class="Apple-converted-space">               </span>&lt;h4 className="font-bold text-gray-800 mb-2"&gt;Next Steps in Pardot&lt;/h4&gt;</p>
<p class="p1"><span class="Apple-converted-space">               </span>&lt;ol className="list-decimal list-inside text-sm text-gray-600 space-y-2"&gt;</p>
<p class="p1"><span class="Apple-converted-space">                 </span>&lt;li&gt;Go to &lt;strong&gt;Automations &amp;gt; Automation Rules&lt;/strong&gt;.&lt;/li&gt;</p>
<p class="p1"><span class="Apple-converted-space">                 </span>&lt;li&gt;Create a new rule: "MQL Assignment Logic".&lt;/li&gt;</p>
<p class="p1"><span class="Apple-converted-space">                 </span>&lt;li&gt;Set Match Type to &lt;strong&gt;"Match Any"&lt;/strong&gt;.&lt;/li&gt;</p>
<p class="p1"><span class="Apple-converted-space">                 </span>&lt;li&gt;Add a "Rule Group" for each bullet point above.&lt;/li&gt;</p>
<p class="p1"><span class="Apple-converted-space">                 </span>&lt;li&gt;Add Action: &lt;strong&gt;Assign to User&lt;/strong&gt; (or Queue).&lt;/li&gt;</p>
<p class="p1"><span class="Apple-converted-space">                 </span>&lt;li&gt;Add Action: &lt;strong&gt;Set Profile Status to "MQL"&lt;/strong&gt;.&lt;/li&gt;</p>
<p class="p1"><span class="Apple-converted-space">               </span>&lt;/ol&gt;</p>
<p class="p1"><span class="Apple-converted-space">             </span>&lt;/Card&gt;</p>
<p class="p1"><span class="Apple-converted-space">             </span>&lt;Card&gt;</p>
<p class="p1"><span class="Apple-converted-space">               </span>&lt;h4 className="font-bold text-gray-800 mb-2"&gt;Why this works&lt;/h4&gt;</p>
<p class="p1"><span class="Apple-converted-space">               </span>&lt;p className="text-sm text-gray-600 mb-3"&gt;</p>
<p class="p1"><span class="Apple-converted-space">                 </span>This "Blended Scoring" model ensures your Sales team isn't overwhelmed by students or competitors (who might have high scores but low grades) or ignoring perfect-fit prospects who just haven't clicked enough emails yet.</p>
<p class="p1"><span class="Apple-converted-space">               </span>&lt;/p&gt;</p>
<p class="p1"><span class="Apple-converted-space">             </span>&lt;/Card&gt;</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">      </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">    </span>);</p>
<p class="p1"><span class="Apple-converted-space">  </span>};</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">  </span>return (</p>
<p class="p1"><span class="Apple-converted-space">    </span>&lt;div className="min-h-screen bg-slate-50 text-slate-900 p-4 md:p-8 font-sans"&gt;</p>
<p class="p1"><span class="Apple-converted-space">      </span>&lt;div className="max-w-5xl mx-auto"&gt;</p>
<p class="p1"><span class="Apple-converted-space">        </span>{/* Header */}</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;header className="flex items-center justify-between mb-12"&gt;</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;div className="flex items-center gap-3"&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-2.5 rounded-lg shadow-lg"&gt;</p>
<p class="p1"><span class="Apple-converted-space">              </span>&lt;Target className="w-6 h-6 text-white" /&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;div&gt;</p>
<p class="p1"><span class="Apple-converted-space">              </span>&lt;h1 className="text-2xl font-bold text-slate-800 tracking-tight"&gt;Pardot MQL Architect&lt;/h1&gt;</p>
<p class="p1"><span class="Apple-converted-space">              </span>&lt;p className="text-xs text-slate-500 font-medium uppercase tracking-wider"&gt;Scoring &amp; Grading Strategy Tool&lt;/p&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;/div&gt;</p>
<p class="p2"><span class="Apple-converted-space">          </span></p>
<p class="p1"><span class="Apple-converted-space">          </span>{/* Progress Steps */}</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;div className="hidden md:flex items-center gap-2"&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>{[1, 2, 3, 4].map(s =&gt; (</p>
<p class="p1"><span class="Apple-converted-space">              </span>&lt;React.Fragment key={s}&gt;</p>
<p class="p1"><span class="Apple-converted-space">                </span>&lt;div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2</p>
<p class="p1"><span class="Apple-converted-space">                  </span>${step &gt;= s<span class="Apple-converted-space"> </span></p>
<p class="p1"><span class="Apple-converted-space">                    </span>? 'bg-blue-600 border-blue-600 text-white'<span class="Apple-converted-space"> </span></p>
<p class="p1"><span class="Apple-converted-space">                    </span>: 'bg-white border-gray-200 text-gray-400'}`}&gt;</p>
<p class="p1"><span class="Apple-converted-space">                  </span>{s}</p>
<p class="p1"><span class="Apple-converted-space">                </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">                </span>{s !== 4 &amp;&amp; &lt;div className={`w-8 h-0.5 ${step &gt; s ? 'bg-blue-600' : 'bg-gray-200'}`} /&gt;}</p>
<p class="p1"><span class="Apple-converted-space">              </span>&lt;/React.Fragment&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>))}</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;/header&gt;</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">        </span>{/* Main Content Area */}</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;main className="mb-12"&gt;</p>
<p class="p1"><span class="Apple-converted-space">          </span>{step === 1 &amp;&amp; renderStep1()}</p>
<p class="p1"><span class="Apple-converted-space">          </span>{step === 2 &amp;&amp; renderStep2()}</p>
<p class="p1"><span class="Apple-converted-space">          </span>{step === 3 &amp;&amp; renderStep3()}</p>
<p class="p1"><span class="Apple-converted-space">          </span>{step === 4 &amp;&amp; renderStep4()}</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;/main&gt;</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">        </span>{/* Navigation Footer */}</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-10"&gt;</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;div className="max-w-5xl mx-auto flex justify-between items-center"&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;Button<span class="Apple-converted-space"> </span></p>
<p class="p1"><span class="Apple-converted-space">              </span>variant="secondary"<span class="Apple-converted-space"> </span></p>
<p class="p1"><span class="Apple-converted-space">              </span>onClick={() =&gt; setStep(s =&gt; Math.max(1, s - 1))}</p>
<p class="p1"><span class="Apple-converted-space">              </span>disabled={step === 1}</p>
<p class="p1"><span class="Apple-converted-space">              </span>className={step === 1 ? "invisible" : ""}</p>
<p class="p1"><span class="Apple-converted-space">            </span>&gt;</p>
<p class="p1"><span class="Apple-converted-space">              </span>Back</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;/Button&gt;</p>
<p class="p2"><span class="Apple-converted-space">            </span></p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;div className="text-sm font-medium text-gray-500"&gt;</p>
<p class="p1"><span class="Apple-converted-space">              </span>Step {step} of 4</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;/div&gt;</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;Button<span class="Apple-converted-space"> </span></p>
<p class="p1"><span class="Apple-converted-space">              </span>onClick={() =&gt; setStep(s =&gt; Math.min(4, s + 1))}</p>
<p class="p1"><span class="Apple-converted-space">              </span>disabled={step === 4} // In step 4 we just restart or stay</p>
<p class="p1"><span class="Apple-converted-space">              </span>className={step === 4 ? "invisible" : ""}</p>
<p class="p1"><span class="Apple-converted-space">            </span>&gt;</p>
<p class="p1"><span class="Apple-converted-space">              </span>{step === 3 ? "Generate Logic" : "Next"} &lt;ArrowRight className="w-4 h-4" /&gt;</p>
<p class="p1"><span class="Apple-converted-space">            </span>&lt;/Button&gt;</p>
<p class="p1"><span class="Apple-converted-space">          </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;/footer&gt;</p>
<p class="p2"><span class="Apple-converted-space">        </span></p>
<p class="p1"><span class="Apple-converted-space">        </span>{/* Padding for fixed footer */}</p>
<p class="p1"><span class="Apple-converted-space">        </span>&lt;div className="h-20"&gt;&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">      </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">    </span>&lt;/div&gt;</p>
<p class="p1"><span class="Apple-converted-space">  </span>);</p>
<p class="p1">}</p>
</body>
</html>
