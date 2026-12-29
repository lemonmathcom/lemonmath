require 'json'
require 'mathtype_to_mathml'
out={}
ARGV.each{|f| begin; out[f]=MathTypeToMathML::Converter.new(File.binread(f)).convert; rescue => e; out[f]='ERR '+e.to_s[0,80]; end}
puts JSON.generate(out)
