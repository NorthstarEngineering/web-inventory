#!/usr/bin/env python3
"""Source-level CFG traces and exact rank for the scenarios in the five JUnit suites."""
import re
import math
from functools import lru_cache
from fractions import Fraction
from pathlib import Path
D=Path('docs/testing/diagrams/white-box-assignment')
FILES={'price':'PricingEngine-price.mmd','luhn':'CardValidator-isLuhnValid.mmd','brand':'CardValidator-detectBrand.mmd','encode':'RunLengthCodec-encode.mmd','decode':'RunLengthCodec-decode.mmd'}
EDGE=re.compile(r'^\s*N(\d+).*?(-->|-\.->)(?:\|([^|]*)\|)?\s*N(\d+)',re.M); NODE=re.compile(r'\bN(\d+)\s*(?:\(\[|\[|\{)')
@lru_cache(None)
def edges(method):
 s=(D/FILES[method]).read_text(); ns=set(NODE.findall(s)); found=EDGE.findall(s); ns-={d for a,ar,l,d in found if ar=='-.->'}; exits={n for n in ns if re.search(rf'\bN{n}\(\["\d+ (?:Normal|Exceptional) exit"\]\)',s)}
 return [(a,l.strip(),'X' if z in exits else z) for a,ar,l,z in found if ar=='-->' and a in ns and z in ns]
def vector(method,path):
 es=edges(method); out=[0]*len(es)
 for a,b in zip(path,path[1:]):
  ix=[i for i,(x,l,z) in enumerate(es) if x==a and z==b]
  if not ix: raise ValueError(f'{method}: missing {a}->{b}')
  out[ix[0]]+=1
 return out
def rank(rows):
 piv={}
 for row0 in rows:
  row=[Fraction(x) for x in row0]
  for c in range(len(row)):
   x=row[c]
   if not x: continue
   if c in piv: row=[a-x*b for a,b in zip(row,piv[c])]
   else: row=[a/x for a in row];piv[c]=row;break
 return len(piv)
def luhn(s):
 if s is None:return None
 s=s.replace(' ','').replace('-','');p=['00','01','02']
 if not s:return p+['19','X']
 p+=['03'];doub=False;total=0
 for c in s[::-1]:
  p+=['04','05']
  if c<'0':return p+['19','X']
  p+=['22']
  if c>'9':return p+['19','X']
  p+=['06','07'];d=ord(c)-48
  if doub:
   p+=['08','09']
   if d*2>9:p+=['10'];d=d*2-9
   else:p+=['11'];d*=2
  else:p+=['12']
  if doub:p+=['12']
  total+=d;p+=['13','14'];doub=not doub
 p+=['04','17'];p+=['18','X'] if total%10==0 else ['19','X'];return p
def brand(s):
 if s is None:return None
 s=s.replace(' ','').replace('-','');p=['00','01','02']
 if not s:return p+['27','X']
 p+=['03'];i=0
 while True:
  p+=['04']
  if i>=len(s):break
  p+=['05']
  if not s[i].isdigit():return p+['27','X']
  p+=['06'];i+=1
 p+=['08','09']
 if s.startswith('4'):
  p+=['10']
  if len(s)==13:return p+['11','X']
  p+=['12']
  if len(s)==16:return p+['11','X']
  p+=['13']
  if len(s)==19:return p+['11','X']
  p+=['14']
 else:p+=['14']
 if len(s)!=16:
  p+=['24']
  if len(s)==15:
   p+=['25']
   if s.startswith('34'):return p+['26','X']
   p+=['28']
   if s.startswith('37'):return p+['26','X']
   return p+['27','X']
  return p+['27','X']
 p+=['15'];p2=int(s[:2]);p4=int(s[:4]);p+=['16']
 if p2>=51:
  p+=['17']
  if p2<=55:return p+['19','X']
  p+=['18']
 else:p+=['18']
 if p4<2221:return p+['24','27','X']
 p+=['20']
 if p4<=2720:return p+['19','X']
 return p+['24','27','X']
def encode(s):
 if s is None:return ['00','01','02','X']
 p=['00','01','03']
 if not s:return p+['16','X']
 p+=['04'];i=0
 while True:
  p+=['05']
  if i>=len(s):return p+['17','X']
  ch=s[i];p+=['06']
  if ch.isdigit():return p+['02','X']
  p+=['07'];count=1
  while True:
   p+=['08']
   if i+count>=len(s):p+=['12'];break
   p+=['09']
   if s[i+count]!=ch:p+=['12'];break
   p+=['10'];count+=1
  p+=['20']
  if count>1:p+=['21']
  p+=['13'];i+=count
def decode(s):
 if s is None:return ['00','01','02','X']
 p=['00','01','03']
 if not s:return p+['22','X']
 p+=['05'];i=0;n=len(s)
 while i<n:
  p+=['06','07'];ch=s[i]
  if ch.isdigit():return p+['02','X']
  p+=['08'];i+=1
  if i>=n:p+=['09','20'];continue
  p+=['09','10']
  if not s[i].isdigit():p+=['20'];continue
  p+=['11'];count=0
  while True:
   p+=['12']
   if i>=n:break
   p+=['26']
   if not s[i].isdigit():break
   p+=['13'];count=count*10+int(s[i]);i+=1;p+=['14']
   if count>1_000_000:return p+['02','X']
  if count<2:return p+['15','02','X']
  p+=['15','16'];k=0
  while k<count:
   p+=['17','18'];k+=1
  p+=['17']
 return p+['06','23','X']
def price(items,tier,coupon,express,region='EU'):
 if items is None:return ['00','01','04','X']
 p=['00','01','02']
 if not items:return p+['04','X']
 p+=['03']
 if tier is None:return p+['04','X']
 p+=['05']
 if region is None or region.strip().upper() not in {'EU','US-CA','US-OR','EG'}:return p+['X']
 p+=['06'];subtotal=taxable=0.0
 for q,unit,exempt in items:
  p+=['07']
  if q is None:p+=['08','04','X'];return p
  p+=['08','09']
  if q<=0:p+=['04','X'];return p
  p+=['10']
  if unit<0:p+=['04','X'];return p
  p+=['11','12'];raw=q*unit
  if q>=100:p+=['15'];bulk=.15
  else:
   p+=['13']
   if q>=50:p+=['16'];bulk=.10
   else:
    p+=['14']
    if q>=10:p+=['17'];bulk=.05
    else:p+=['19'];bulk=0
  line=raw*(1-bulk);subtotal+=line;p+=['20','21']
  if exempt:p+=['23']
  else:p+=['22'];taxable+=line
  p+=['24']
 p+=['07','18','25'];td=0.0
 if tier=='GOLD':
  p+=['26']
  if subtotal>=50:p+=['27'];td=subtotal*.10
  else:p+=['30']
 elif tier=='SILVER':p+=['30']
 else:p+=['30']
 if p[-1]=='30':
  if tier=='SILVER':
   p+=['31']
   if subtotal>=100:p+=['32'];td=subtotal*.05
   else:p+=['33']
  else:p+=['33']
 p+=['34']
 if coupon is None:p+=['61','35'];code=''
 else:p+=['62','35'];code=coupon.strip().upper()
 cd=0.0;free=False
 if not code:p+=['43']
 elif code=='SAVE10':
  p+=['36','37']
  if subtotal>=50:p+=['38'];cd=10
  p+=['43']
 elif code=='PCT20':
  p+=['36','39']
  if tier!='GOLD':p+=['40'];cd=min(subtotal*.20,100)
  p+=['43']
 elif code=='FREESHIP':p+=['36','41','43'];free=True
 else:return p+['36','42','X']
 total_discount=min(td+cd,subtotal*.25)
 discounted=subtotal-total_discount;p+=['44','45']
 if subtotal==0:p+=['46']
 else:p+=['47']
 p+=['48']
 discount_factor=1.0 if subtotal==0 else discounted/subtotal
 rate={'EU':.20,'US-CA':.0825,'US-OR':0.0,'EG':.14}[region.strip().upper()]
 tax=taxable*discount_factor*rate
 p+=['49']
 if free:p+=['52'];shipping=0.0
 elif discounted>=200:
  p+=['51','53']
  if express:p+=['54'];shipping=15.0
  else:p+=['55'];shipping=0.0
 else:
  p+=['51','56']
  if express:p+=['57'];shipping=25.0
  else:p+=['58'];shipping=10.0
 p+=['59']
 if any(not math.isfinite(value) for value in (subtotal,total_discount,tax,shipping,discounted+tax+shipping)):
  return p+['64','X']
 return p+['X']
# Values below are taken from the checked-in tests; multiple parameter values are individual cases.
SCENARIOS={
 'luhn':[("isLuhnValid_0Iterations_emptyOrWhitespace_returnsFalse",x) for x in ['', '  - - ']]+[("isLuhnValid_1Iteration_singleDigit",x) for x in ['0','59','5']]+[("isLuhnValid_2Iterations_twoDigits",x) for x in ['18','19']]+[("isLuhnValid_typical16AndMax19Iterations_andNonDigit",x) for x in ['4532 0151 1283 0366','4000-0000-0000-0000-006','4532015112830367','4532a15112830366','4532/15112830366']],
 'brand':[("detectBrand_emptyOrNonDigit_returnsUnknown",x) for x in ['', '411111111111111a']]+[("detectBrand_boundariesAndMcdc",x) for x in ['4000000000000','4000000000000000','4000000000000000000','400000000000','40000000000000','40000000000000000','400000000000000000','5099999999999999','5100000000000000','5599999999999999','5600000000000000','2220999999999999','2221000000000000','2720999999999999','2721000000000000','510000000000','510000000000000','340000000000000','370000000000000','350000000000000','3400000000000000']],
 'encode':[],
 'decode':[("decode_null_throwsIllegalArgumentException",None),("decode_empty_returnsEmpty",''),("decode_leadingDigit_rejectedByLoopGuard",'3a')]
}
# Expand test methods with multiple asserted input invocations.
SCENARIOS['encode']=[('encode_null_throwsIllegalArgumentException',None),('encode_empty_returnsEmpty',''),('encode_singleAndMultipleRuns_encodesCorrectly','a'),('encode_singleAndMultipleRuns_encodesCorrectly','aaabcc'),('encode_singleAndMultipleRuns_encodesCorrectly','abc'),('encode_containsDigit_throwsIllegalArgumentException','a1b'),('encode_containsDigit_throwsIllegalArgumentException','3'),('encode_alternatingSingleAndRepeatedRuns_preservesEveryRun','aabcccdeeeffg'),('encode_twoCharacterRun_encodesMinimumExplicitCount','aa')]
SCENARIOS['decode'] += [('decode_countBelow2_throwsIllegalArgumentException',x) for x in ['a1','a0','a1b']]+[('decode_countAtAndAboveMax_boundary','a1000001')]+[('decode_multipleDigitCounts_thenLiteral_decodesEachOuterIteration',x) for x in ['ab12z','xy3q']]+[('decode_minimumExplicitCount_thenLiteral_decodesBothSegments','a2b')]+[('decode_countRunAtEnd_andAfterLiteral_decodesRun',x) for x in ['a2','ab2']]+[('roundTrip_validInputs_preservesOriginal',x) for x in ['x','aaabcc','wwwwaaadexxxxxxywww','abccba']]
PRICE_SCENARIOS=[
 ('price_nullItems_throwsIllegalArgumentException',None,'STANDARD',None,False),
 ('price_emptyItems_throwsIllegalArgumentException',[],'STANDARD',None,False),
 ('price_nullTier_throwsIllegalArgumentException',[(1,10,False)],None,None,False),
 ('price_nullLineItem_throwsIllegalArgumentException',[(None,10,False)],'STANDARD',None,False),
 ('price_nonPositiveQuantity_throwsIllegalArgumentException',[(0,10,False)],'STANDARD',None,False),
 ('price_negativeUnitPrice_throwsIllegalArgumentException',[(1,-.01,False)],'STANDARD',None,False),
 ('price_unknownCoupon_throwsIllegalArgumentException',[(1,10,False)],'STANDARD','BADCODE',False),
 ('price_bulkDiscount_allTiersAndTaxExempt',[(9,1,False),(10,1,True),(50,1,False),(100,1,False)],'STANDARD','  ',False),
 ('price_zeroUnitPrice_handlesZeroSubtotal',[(1,0,False)],'STANDARD',None,False),
 ('price_mcdc_goldAbove50_applies10Percent',[(1,50,False)],'GOLD',None,False),
 ('price_mcdc_goldBelow50_noTierDiscount',[(1,49.99,False)],'GOLD',None,False),
 ('price_mcdc_silverAbove100_applies5Percent',[(1,100,False)],'SILVER',None,False),
 ('price_mcdc_silverBelow100_noTierDiscount',[(1,99.99,False)],'SILVER',None,False),
 ('price_save10_above50_applies10Off',[(1,50,False)],'STANDARD',' save10 ',False),
 ('price_save10_below50_noDiscount',[(1,49.99,False)],'STANDARD','SAVE10',False),
 ('price_pct20_standard_uncappedAndCappedAt100',[(1,100,False)],'STANDARD','pct20',False),
 ('price_pct20_standard_uncappedAndCappedAt100',[(1,600,False)],'STANDARD','pct20',False),
 ('price_pct20_gold_notApplicable',[(1,100,False)],'GOLD','PCT20',False),
 ('price_stacking_cappedAt25Percent',[(1,50,False)],'GOLD','SAVE10',False),
 ('price_freeship_overridesExpressShipping',[(1,50,False)],'STANDARD','freeship',True),
 ('price_shipping_above200_standardFree_express15',[(1,200,False)],'STANDARD',None,True),
 ('price_shipping_below200_standard10_express25',[(1,199.99,False)],'STANDARD',None,True),
 ('price_basisPathWitnesses_coverCombinedItemCouponAndShippingRoutes',[(49,2,True),(100,2,True),(150,2,True)],'SILVER','PCT20',False),
 ('price_basisPathWitnesses_coverCombinedItemCouponAndShippingRoutes',[(150,1,True),(1,50,False)],'GOLD','',True),
 ('price_basisPathWitnesses_coverCombinedItemCouponAndShippingRoutes',[(99,2,True),(49,2,False),(1,1,True)],'GOLD','',False),
 ('price_basisPathWitnesses_coverCombinedItemCouponAndShippingRoutes',[(150,9.99,False)],'GOLD','FREESHIP',False),
 ('price_basisPathWitnesses_coverCombinedItemCouponAndShippingRoutes',[(50,99.99,True),(100,50,True)],'SILVER','FREESHIP',True),
 ('price_nullRegion_propagatesTaxRateExceptionBeforeItemIteration',[(1,10,False)],'STANDARD',None,False,None),
 ('price_nanUnitPrice_reachesRoundingAndThrowsNumberFormatException',[(1,float('nan'),False)],'STANDARD',None,False,'EU'),
]
TRACERS={'price':price,'luhn':luhn,'brand':brand,'encode':encode,'decode':decode}
def main():
 cases={}
 cases['price']=[(row[0],tuple(row[1:])) for row in PRICE_SCENARIOS]
 cases.update(SCENARIOS)
 for method,tests in cases.items():
  paths=[]
  for test,value in tests:
   p=TRACERS[method](*value) if method=='price' else TRACERS[method](value)
   if p is None:continue
   v=vector(method,p);paths.append((test,value,p,v))
  basis=[]
  for item in paths:
   if rank([x[3] for x in basis]+[item[3]])>len(basis):basis.append(item)
  print(f'{method}: {len(paths)} traced calls; executed-path matrix {len(paths)}x{len(edges(method))}; exact rank {len(basis)}')
  for test,value,p,v in basis:
   print('  ',test,repr(value),' -> '.join(p))
if __name__=='__main__':main()
