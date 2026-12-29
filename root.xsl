<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet xmlns:xsl="http://www.w3.org/1999/XSL/Transform" version="1.0">
    <xsl:template match="tmpl[selector='tmROOT']">
        <msqrt><xsl:apply-templates select="slot[1] | pile[1]"/></msqrt>
    </xsl:template>
    <xsl:template match="tmpl[selector='tmROOT' and variation='tvROOT_NTH']">
        <mroot><xsl:apply-templates select="slot[1] | pile[1]"/><xsl:apply-templates select="slot[2] | pile[2]"/></mroot>
    </xsl:template>
    <xsl:template match="tmpl" priority="-1">
        <mrow><mtext>⟦<xsl:value-of select="selector"/>⟧</mtext><xsl:apply-templates select="slot | pile"/></mrow>
    </xsl:template>
</xsl:stylesheet>
