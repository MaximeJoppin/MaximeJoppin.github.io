-- Coup de pouce dû à cette éclosion, ou nil. `top` : meilleure zone du joueur. L'excellent tirage attend qu'il y soit, et
-- que l'enclos `pen` soit à la mesure de cette zone (ni presque vide, ni déjà bien au-delà).
function DciFortune.due(zones: any, eco: any, s: State, zone: number, top: number, pen: number): string?
	local f = eco.fortune
	local unit, most = common(zones, zone), pen * f.big.pen[2]
	local fits = most > unit * f.big.ratio[1] and most <= unit * f.big.ratio[2]
	if s.owed or s.hatches + 1 == f.starter.hatch then
		return "Starter"
	elseif s.wait >= f.big.after and zone >= top and fits then
		return "Big"
	elseif s.dry >= f.good.after then
		return "Good"
	end
	return nil
end
