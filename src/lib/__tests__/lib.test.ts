import { describe, expect, it } from "vitest";
import { normalizePhone, waLink, waServiceLink, requestMessage, WHATSAPP_MESSAGES } from "../whatsapp";
import { validate } from "../validation";
import { SERVICES } from "@/data/services";

describe("whatsapp", () => {
  it("usa o número oficial", () => {
    expect(waLink()).toBe("https://wa.me/244951056009");
  });
  it("normaliza números angolanos locais e internacionais", () => {
    expect(normalizePhone("923 456 789")).toBe("244923456789");
    expect(normalizePhone("+244 923-456-789")).toBe("244923456789");
    expect(normalizePhone("00244923456789")).toBe("244923456789");
    expect(normalizePhone("+351 911 055 388")).toBe("351911055388");
  });
  it("tem mensagem automática para cada serviço", () => {
    for (const s of SERVICES) expect(WHATSAPP_MESSAGES[s.slug], s.slug).toBeTruthy();
    expect(decodeURIComponent(waServiceLink("cameras-de-vigilancia-cctv"))).toContain("instalação de câmaras de vigilância");
    expect(decodeURIComponent(waServiceLink("assistencia"))).toContain("contrato de assistência técnica");
  });
  it("monta o resumo do pedido sem campos vazios", () => {
    const m = requestMessage("orcamento", [["Nome", "Ana"], ["Empresa", ""], ["Telefone", "923"]]);
    expect(m).toBe("Olá, C.O CONNECT! Pedido de orçamento (enviado pelo website):\nNome: Ana\nTelefone: 923");
  });
});

describe("validação", () => {
  const rules = { name: { required: true, min: 3 }, phone: { required: true, phone: true }, email: { email: true } } as const;
  it("exige campos obrigatórios", () => {
    expect(validate({ name: "", phone: "", email: "" }, rules)).toEqual({ name: "Campo obrigatório.", phone: "Campo obrigatório." });
  });
  it("valida telefone e email", () => {
    const e = validate({ name: "Ana Silva", phone: "12", email: "x@" }, rules);
    expect(e.phone).toBeTruthy();
    expect(e.email).toBeTruthy();
    expect(validate({ name: "Ana Silva", phone: "923 456 789", email: "" }, rules)).toEqual({});
  });
});
