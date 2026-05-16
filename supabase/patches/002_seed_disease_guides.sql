alter table maizecare.disease_guides add column if not exists severity text not null default 'Medium';

insert into maizecare.disease_guides (title, type, affected_stage, symptoms, prevention, control_measures, severity)
select 'Fall armyworm', 'PEST'::maizecare.guide_type, 'Seedling to vegetative', 'Ragged leaf holes, sawdust-like frass, windowing, and feeding damage in the whorl.', 'Scout fields weekly, plant early where suitable, destroy crop residues, and encourage natural enemies.', 'Apply recommended biological or chemical controls early, targeting the whorl before severe damage develops.', 'High'
where not exists (select 1 from maizecare.disease_guides where lower(title) = lower('Fall armyworm'));

insert into maizecare.disease_guides (title, type, affected_stage, symptoms, prevention, control_measures, severity)
select 'Maize stem borer', 'PEST'::maizecare.guide_type, 'Seedling to tasseling', 'Dead hearts, pin holes on leaves, tunneling in stems, weak stalks, and broken plants.', 'Remove crop residues, rotate crops, plant resistant varieties where available, and scout young crops.', 'Use targeted whorl treatment or approved insecticides early; heavily damaged stems rarely recover fully.', 'High'
where not exists (select 1 from maizecare.disease_guides where lower(title) = lower('Maize stem borer'));

insert into maizecare.disease_guides (title, type, affected_stage, symptoms, prevention, control_measures, severity)
select 'Cutworms', 'PEST'::maizecare.guide_type, 'Emergence to seedling', 'Young seedlings cut near soil level, missing plant stands, and feeding damage mostly at night.', 'Prepare land early, remove weeds before planting, and inspect fields soon after emergence.', 'Spot treat affected patches and replant gaps where plant population has dropped severely.', 'Medium'
where not exists (select 1 from maizecare.disease_guides where lower(title) = lower('Cutworms'));

insert into maizecare.disease_guides (title, type, affected_stage, symptoms, prevention, control_measures, severity)
select 'Maize aphids', 'PEST'::maizecare.guide_type, 'Vegetative to tasseling', 'Clusters of small insects on leaves and tassels, sticky honeydew, curled leaves, and weak plants.', 'Avoid excessive nitrogen, conserve beneficial insects, and monitor during dry periods.', 'Use approved controls only when populations are high and plants show stress or tassel damage.', 'Medium'
where not exists (select 1 from maizecare.disease_guides where lower(title) = lower('Maize aphids'));

insert into maizecare.disease_guides (title, type, affected_stage, symptoms, prevention, control_measures, severity)
select 'Maize weevil', 'PEST'::maizecare.guide_type, 'Storage', 'Small round holes in stored grain, powdery dust, weight loss, and reduced seed quality.', 'Dry grain properly, clean stores, use airtight storage, and avoid mixing old and new grain.', 'Sort infested grain, improve storage hygiene, and use approved storage protectants where appropriate.', 'High'
where not exists (select 1 from maizecare.disease_guides where lower(title) = lower('Maize weevil'));

insert into maizecare.disease_guides (title, type, affected_stage, symptoms, prevention, control_measures, severity)
select 'Larger grain borer', 'PEST'::maizecare.guide_type, 'Storage', 'Severe tunneling in grain and cobs, large quantities of dust, and rapid storage losses.', 'Store dry maize in sealed containers and inspect stores regularly for early signs.', 'Isolate infested grain quickly and use approved storage pest control guidance.', 'High'
where not exists (select 1 from maizecare.disease_guides where lower(title) = lower('Larger grain borer'));

insert into maizecare.disease_guides (title, type, affected_stage, symptoms, prevention, control_measures, severity)
select 'Termites', 'PEST'::maizecare.guide_type, 'Seedling to maturity', 'Plants wilt or lodge, roots and lower stems are eaten, and soil galleries appear around plants.', 'Avoid leaving woody residues, improve soil organic matter, and monitor dry fields closely.', 'Destroy mounds where recommended and spot treat affected areas using locally approved methods.', 'Medium'
where not exists (select 1 from maizecare.disease_guides where lower(title) = lower('Termites'));

insert into maizecare.disease_guides (title, type, affected_stage, symptoms, prevention, control_measures, severity)
select 'African armyworm', 'PEST'::maizecare.guide_type, 'Seedling to vegetative', 'Rapid leaf stripping by caterpillars, marching larvae, and sudden bare patches in fields.', 'Monitor outbreak alerts and scout grasslands and maize fields after rains.', 'Act quickly with recommended control before larvae mature and spread across the field.', 'High'
where not exists (select 1 from maizecare.disease_guides where lower(title) = lower('African armyworm'));

insert into maizecare.disease_guides (title, type, affected_stage, symptoms, prevention, control_measures, severity)
select 'Corn earworm', 'PEST'::maizecare.guide_type, 'Silking to grain filling', 'Feeding damage on silks and cob tips, frass near ears, and damaged kernels.', 'Plant on time, monitor during silking, and reduce alternative host weeds near fields.', 'Use timely control at early larval stages; late control inside cobs is less effective.', 'Medium'
where not exists (select 1 from maizecare.disease_guides where lower(title) = lower('Corn earworm'));

insert into maizecare.disease_guides (title, type, affected_stage, symptoms, prevention, control_measures, severity)
select 'White grubs', 'PEST'::maizecare.guide_type, 'Seedling to vegetative', 'Patchy wilting, poor stands, roots chewed below ground, and plants that pull out easily.', 'Rotate crops, prepare land well, and inspect soil in fields with previous grass or pasture.', 'Spot manage affected zones and replant where plant population is badly reduced.', 'Medium'
where not exists (select 1 from maizecare.disease_guides where lower(title) = lower('White grubs'));

insert into maizecare.disease_guides (title, type, affected_stage, symptoms, prevention, control_measures, severity)
select 'Maize lethal necrosis', 'DISEASE'::maizecare.guide_type, 'Vegetative to flowering', 'Yellow streaking, leaf drying from margins, stunted plants, premature aging, and poor cob formation.', 'Use certified seed, rotate crops, control insect vectors, and remove infected volunteer maize.', 'Uproot and destroy infected plants safely; avoid replanting maize immediately in severe fields.', 'High'
where not exists (select 1 from maizecare.disease_guides where lower(title) = lower('Maize lethal necrosis'));

insert into maizecare.disease_guides (title, type, affected_stage, symptoms, prevention, control_measures, severity)
select 'Northern leaf blight', 'DISEASE'::maizecare.guide_type, 'Vegetative to grain filling', 'Long cigar-shaped grey-green lesions that turn tan as infection develops.', 'Plant tolerant varieties, rotate crops, and reduce infected residue carryover.', 'Apply suitable fungicide early where disease pressure is high and extension advice supports it.', 'Medium'
where not exists (select 1 from maizecare.disease_guides where lower(title) = lower('Northern leaf blight'));

insert into maizecare.disease_guides (title, type, affected_stage, symptoms, prevention, control_measures, severity)
select 'Common rust', 'DISEASE'::maizecare.guide_type, 'Vegetative to grain filling', 'Small reddish-brown pustules scattered on both leaf surfaces, sometimes causing leaf yellowing.', 'Use tolerant varieties and monitor fields during cool, humid weather.', 'Apply recommended fungicide only when infection is early and likely to affect yield.', 'Medium'
where not exists (select 1 from maizecare.disease_guides where lower(title) = lower('Common rust'));

insert into maizecare.disease_guides (title, type, affected_stage, symptoms, prevention, control_measures, severity)
select 'Gray leaf spot', 'DISEASE'::maizecare.guide_type, 'Vegetative to grain filling', 'Rectangular grey to tan lesions limited by leaf veins, leading to leaf blight under high pressure.', 'Rotate with non-maize crops, manage residue, and select tolerant hybrids.', 'Use fungicide where risk is high and lesions appear before tasseling.', 'High'
where not exists (select 1 from maizecare.disease_guides where lower(title) = lower('Gray leaf spot'));

insert into maizecare.disease_guides (title, type, affected_stage, symptoms, prevention, control_measures, severity)
select 'Maize streak virus', 'DISEASE'::maizecare.guide_type, 'Seedling to vegetative', 'Narrow pale yellow streaks along leaves, stunting, poor vigor, and reduced cob development.', 'Plant resistant varieties, plant on time, and control leafhopper vectors.', 'Remove severely infected young plants; vector control is most useful early in the crop.', 'High'
where not exists (select 1 from maizecare.disease_guides where lower(title) = lower('Maize streak virus'));

insert into maizecare.disease_guides (title, type, affected_stage, symptoms, prevention, control_measures, severity)
select 'Common smut', 'DISEASE'::maizecare.guide_type, 'Vegetative to reproductive', 'Swollen grey-white galls on ears, tassels, leaves, or stems that later release black spores.', 'Avoid plant injury, rotate crops, and use tolerant varieties where available.', 'Remove and destroy galls before they rupture to reduce spore spread.', 'Medium'
where not exists (select 1 from maizecare.disease_guides where lower(title) = lower('Common smut'));

insert into maizecare.disease_guides (title, type, affected_stage, symptoms, prevention, control_measures, severity)
select 'Head smut', 'DISEASE'::maizecare.guide_type, 'Tasseling to silking', 'Tassels or ears replaced by black spore masses, often with distorted plant growth.', 'Use clean certified seed, rotate crops, and avoid planting maize repeatedly in infected fields.', 'Rogue infected plants before spores spread and follow seed treatment recommendations.', 'High'
where not exists (select 1 from maizecare.disease_guides where lower(title) = lower('Head smut'));

insert into maizecare.disease_guides (title, type, affected_stage, symptoms, prevention, control_measures, severity)
select 'Fusarium ear rot', 'DISEASE'::maizecare.guide_type, 'Grain filling to storage', 'White to pink mold on kernels, scattered rotten kernels, and poor grain quality.', 'Control ear-feeding insects, harvest on time, and dry grain quickly after harvest.', 'Sort damaged ears and avoid storing moldy grain for food or feed.', 'High'
where not exists (select 1 from maizecare.disease_guides where lower(title) = lower('Fusarium ear rot'));

insert into maizecare.disease_guides (title, type, affected_stage, symptoms, prevention, control_measures, severity)
select 'Stalk rot', 'DISEASE'::maizecare.guide_type, 'Grain filling to maturity', 'Premature drying, weak stalks, lodging, and internal stem discoloration.', 'Use balanced fertility, avoid drought stress, rotate crops, and select tolerant hybrids.', 'Harvest affected fields early to reduce lodging losses.', 'Medium'
where not exists (select 1 from maizecare.disease_guides where lower(title) = lower('Stalk rot'));

insert into maizecare.disease_guides (title, type, affected_stage, symptoms, prevention, control_measures, severity)
select 'Downy mildew', 'DISEASE'::maizecare.guide_type, 'Seedling to vegetative', 'Chlorotic stripes, white downy growth on leaves in humid conditions, stunting, and malformed tassels.', 'Use resistant varieties, certified seed, and avoid infected residues.', 'Remove infected plants and follow local seed treatment recommendations for future planting.', 'High'
where not exists (select 1 from maizecare.disease_guides where lower(title) = lower('Downy mildew'));

insert into maizecare.disease_guides (title, type, affected_stage, symptoms, prevention, control_measures, severity)
select 'Anthracnose leaf blight', 'DISEASE'::maizecare.guide_type, 'Vegetative to maturity', 'Oval to spindle-shaped lesions on leaves, stalk lesions, and possible top dieback.', 'Rotate crops, bury or manage residue, and avoid continuous maize.', 'Use tolerant varieties and fungicide only when disease appears early under favorable conditions.', 'Medium'
where not exists (select 1 from maizecare.disease_guides where lower(title) = lower('Anthracnose leaf blight'));

insert into maizecare.disease_guides (title, type, affected_stage, symptoms, prevention, control_measures, severity)
select 'Bacterial leaf streak', 'DISEASE'::maizecare.guide_type, 'Vegetative to grain filling', 'Narrow tan to orange streaks between veins, often water-soaked when fresh.', 'Use clean seed, rotate crops, manage residue, and avoid moving through wet fields.', 'There is no curative spray; reduce spread through sanitation and resistant varieties where available.', 'Medium'
where not exists (select 1 from maizecare.disease_guides where lower(title) = lower('Bacterial leaf streak'));
