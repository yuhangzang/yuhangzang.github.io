{{- .Page.Store.Set "tdOutputFormat" "markdown" -}}
{{- partial "content/markdown-document.md" . }}
{{- with .OutputFormats.Get "html" }}
{{- with index hugo.Data.translation_meta.pages .RelPermalink }}

---

{{ .text }}

[ORCID]({{ hugo.Data.translation_meta.orcid }}) · [CSL JSON]({{ .exportBase | absURL }}.json)
{{ end }}
{{ end }}
