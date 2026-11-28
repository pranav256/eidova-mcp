/** Build app palettes while preserving separately delivered source tokens. */
export function buildWebsiteThemePalettes(palettes, colorEngine) {
    const canvas = colorEngine?null:document.createElement('canvas');
    if(canvas)canvas.width=canvas.height=1;
    const paint=canvas?.getContext('2d',{willReadFrequently:true});
    const rgb = colorEngine?.rgb??((...colors) => {paint.clearRect(0,0,1,1);for(const color of colors){if(!CSS.supports('color',color))throw new Error('Unsupported color: '+color);paint.fillStyle=color;paint.fillRect(0,0,1,1);}return [...paint.getImageData(0,0,1,1).data].slice(0,3);});
    const lum = color => {const c=color.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;});return c[0]*.2126+c[1]*.7152+c[2]*.0722;};
    const ratio=(a,b)=>(Math.max(lum(a),lum(b))+.05)/(Math.min(lum(a),lum(b))+.05);
    const bundledRecipe=(id,tokens)=>{
      const originalTokens=tokens;
      const surfaceOverrides={};
      const layers=surface=>['#fff',tokens['--background'],...(surface==='--background'?[]:[tokens[surface]])];
      const contrast=(color,surface)=>ratio(rgb(...layers(surface),color),rgb(...layers(surface)));
      const readable=(preferred,surfaces)=>[...new Set([tokens[preferred],tokens['--foreground'],tokens['--card-foreground'],tokens['--primary-foreground'],tokens['--background'],'#000','#fff'].filter(Boolean))]
        .find(color=>surfaces.every(surface=>contrast(color,surface)>=4.5));
      const surfaces=['--background','--card','--input'];
      if(!readable('--foreground',surfaces)){
        surfaceOverrides['--card']=tokens['--background'];surfaceOverrides['--input']=tokens['--background'];
        tokens={...tokens,...surfaceOverrides};
      }
      const foreground=readable('--foreground',surfaces);
      const muted=readable('--muted-foreground',surfaces);
      const card=readable('--card-foreground',['--card']);
      const primary=readable('--primary-foreground',['--primary']);
      const secondary=readable('--secondary-foreground',['--secondary']);
      const accent=readable('--accent-foreground',['--accent']);
      if(!foreground||!muted||!card||!primary||!secondary||!accent)throw new Error(id+' needs readable composited app text');
      return {tokens:originalTokens,siteOverrides:{...surfaceOverrides,'--foreground':foreground,'--card-foreground':card,
        '--primary-foreground':primary,'--muted-foreground':muted,'--secondary-foreground':secondary,'--accent-foreground':accent,
        '--ring':foreground,'--action':tokens['--primary'],'--action-foreground':primary}};
    };
    const recipe = (id,tokens,source) => {
      if(source==='bundled')return bundledRecipe(id,tokens);
      const originalTokens=tokens;
      let actionBackgroundToken='--primary';
      const choose = (backgroundToken,textToken) => {
        const surface=rgb(tokens['--background'],tokens[backgroundToken]);
        const candidates=[textToken,'--foreground','--background','--card-foreground'].map(token=>({token,contrast:ratio(rgb(tokens[token]),surface)}));
        return candidates[0].contrast>=4.5?candidates[0]:candidates.sort((a,b)=>b.contrast-a.contrast)[0];
      };
      let selected=choose('--primary','--primary-foreground');
      if(selected.contrast<4.5){actionBackgroundToken='--secondary';selected=choose('--secondary','--secondary-foreground');}
      if(selected.contrast<4.5)throw new Error(id+' has no readable action token pair');
      const backgrounds=['--background','--card','--input'].map(key=>rgb(tokens['--background'],tokens[key]));
      const mutedCandidates=['--muted-foreground','--foreground','--card-foreground','--background'];
      const muted=mutedCandidates.find(key=>backgrounds.every(background=>ratio(rgb(tokens[key]),background)>=4.5));
      if(!muted)throw new Error(id+' needs readable supporting text across its surfaces');
      const textFor=(key,surface)=>{
        const background=rgb(tokens['--background'],tokens[surface]);
        const candidate=[key,'--foreground','--card-foreground','--background'].find(name=>ratio(rgb(tokens[name]),background)>=4.5);
        if(!candidate)throw new Error(id+' needs readable text on '+surface);
        return tokens[candidate];
      };
      const siteOverrides={
        '--muted-foreground':tokens[muted],
        '--secondary-foreground':textFor('--secondary-foreground','--secondary'),
        '--accent-foreground':textFor('--accent-foreground','--accent'),
        '--ring':tokens['--foreground'],
        '--action':tokens[actionBackgroundToken],
        '--action-foreground':tokens[selected.token],
      };
      return {tokens:originalTokens,siteOverrides};
    };
    const oklch = color => {
      const channels=rgb(color).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;});
      const [r,g,b]=channels;
      const l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b);
      const m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b);
      const s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
      const a=1.9779984951*l-2.428592205*m+.4505937099*s;
      const d=.0259040371*l+.7827717662*m-.808675766*s;
      return {chroma:Math.hypot(a,d),hue:(Math.atan2(d,a)*180/Math.PI+360)%360};
    };
    const adapt = (tokens,mode) => {
      const brand=oklch(tokens['--primary']);
      const neutral=oklch(tokens['--background']);
      const chroma=Math.min(neutral.chroma, .012);
      const hue=neutral.chroma>.002?neutral.hue:brand.hue;
      const shade=(l,c=chroma)=>`oklch(${l} ${c.toFixed(4)} ${hue.toFixed(2)})`;
      const dark=mode==='dark';
      const result={...tokens,
        '--background':shade(dark?.17:.975), '--foreground':shade(dark?.96:.23),
        '--card':shade(dark?.22:1), '--card-foreground':shade(dark?.96:.23),
        '--secondary':shade(dark?.28:.93), '--secondary-foreground':shade(dark?.93:.28),
        '--muted':shade(dark?.24:.94), '--muted-foreground':shade(dark?.74:.50),
        '--accent':shade(dark?.31:.90), '--accent-foreground':shade(dark?.96:.23),
        '--border':shade(dark?.43:.80), '--input':shade(dark?.20:.99),
      };
      // Monochrome themes need their action polarity reversed as well.
      if(brand.chroma<.025){result['--primary']=result['--foreground'];result['--primary-foreground']=result['--background'];}
      result['--ring']=result['--foreground'];
      return result;
    };
    return Object.fromEntries(Object.entries(palettes).map(([id,{title,tokens,darkTokens,metadata}])=>{
      const scheme=lum(rgb(tokens['--background']))<.35?'dark':'light';
      const modes={};
      for(const mode of ['light','dark']){
        const native=mode===scheme?tokens:mode==='dark'&&darkTokens&&lum(rgb(darkTokens['--background']))<.35?darkTokens:null;
        modes[mode]={adapted:!native,...recipe(id,native||adapt(tokens,mode),metadata.source)};
      }
      return [id,{title,scheme,modes,...metadata}];
    }));
}
