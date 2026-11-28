import test from 'node:test';
import assert from 'node:assert/strict';
import {buildWebsiteThemePalettes} from '../scripts/website-theme-palettes.mjs';

// A small sRGB compositor keeps these palette regressions independent of a browser install.
const parse=color=>color.startsWith('#')?[...(color.length===4?color.slice(1).split('').map(c=>c+c):color.slice(1).match(/../g)).map(c=>parseInt(c,16)),1]:color.match(/[\d.]+/g).map(Number);
const rgb=(...colors)=>{
  let result=[0,0,0,0];
  for(const color of colors){const [r,g,b,a=1]=parse(color),alpha=a+result[3]*(1-a);result=[...[r,g,b].map((v,i)=>(v*a+result[i]*result[3]*(1-a))/(alpha||1)),alpha];}
  return result.slice(0,3).map(Math.round);
};
const luminance=color=>color.map(c=>{c/=255;return c<=.04045?c/12.92:((c+.055)/1.055)**2.4;}).reduce((sum,c,i)=>sum+c*[.2126,.7152,.0722][i],0);
const contrast=(background,text)=>(Math.max(luminance(rgb(...background,text)),luminance(rgb(...background)))+.05)/(Math.min(luminance(rgb(...background,text)),luminance(rgb(...background)))+.05);
const light={'--background':'#ffffff','--foreground':'#000000','--card':'#ffffff','--card-foreground':'#000000','--primary':'#000000','--primary-foreground':'#ffffff','--secondary':'#eeeeee','--secondary-foreground':'#000000','--muted':'#eeeeee','--muted-foreground':'#000000','--accent':'#eeeeee','--accent-foreground':'#000000','--border':'#cccccc','--input':'#ffffff','--ring':'#000000','--radius':'4px'};

test('bundled app palettes measure translucent foreground against its composited surface',()=>{
  const faint='rgba(190,220,255,.45)';
  const dark={...light,'--background':'#0b3a6f','--foreground':faint,'--card':'rgba(255,255,255,.06)','--card-foreground':faint,'--primary':'#ffffff','--primary-foreground':'#0b3a6f','--secondary':'rgba(255,255,255,.1)','--secondary-foreground':faint,'--muted-foreground':faint,'--accent':'rgba(255,255,255,.1)','--accent-foreground':faint,'--input':'rgba(255,255,255,.06)'};
  assert.ok(contrast(['#fff',dark['--background']],faint)<3);
  const result=buildWebsiteThemePalettes({fixture:{title:'Blueprint',tokens:light,darkTokens:dark,metadata:{source:'bundled'}}},{rgb}).fixture.modes.dark;
  assert.deepEqual(result.tokens,dark,'source token values remain intact');
  const effective={...result.tokens,...result.siteOverrides};
  for(const [foreground,surface]of [['--foreground','--background'],['--card-foreground','--card'],['--muted-foreground','--background'],['--muted-foreground','--card'],['--primary-foreground','--primary'],['--secondary-foreground','--secondary'],['--accent-foreground','--accent']]){
    const layers=['#fff',effective['--background'],...(surface==='--background'?[]:[effective[surface]])];
    assert.ok(contrast(layers,effective[foreground])>=4.5,foreground+' on '+surface);
  }
  assert.notEqual(effective['--foreground'],faint);
});
