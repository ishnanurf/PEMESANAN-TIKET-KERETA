const dataKursi = {
ekonomi:50000,
bisnis:100000,
eksekutif:150000
};

const cmbKursi=document.querySelector("#kursi");
const txtHarga=document.querySelector("#harga");
const txtPenumpang=document.querySelector("#penumpang");
const txtTotal=document.querySelector("#total");
const btnHitung=document.querySelector("#hitung");
const btnPesan=document.querySelector("#pesan");
const cekSetuju=document.querySelector("#persetujuan");

txtHarga.value=dataKursi[cmbKursi.value];
let tempHarga=dataKursi[cmbKursi.value];

cmbKursi.addEventListener("change",function(){
tempHarga=dataKursi[cmbKursi.value];
txtHarga.value=tempHarga;
});

btnHitung.addEventListener("click",function(){
let jumlah=parseInt(txtPenumpang.value);
txtTotal.value=tempHarga*jumlah;
});

btnPesan.disabled=true;

cekSetuju.addEventListener("change",function(){
btnPesan.disabled=!cekSetuju.checked;
});